import { React, cn, jsxRuntime } from "./vendor.js";

const { jsx } = jsxRuntime;

const limit = (e, t, n) => Math.min(n, Math.max(t, e));
const MAX_SPEED = 4;
const SMOKE_VERTEX = "precision highp float;attribute vec2 p;uniform vec2 px;varying vec2 v,vL,vR,vT,vB;void main(){v=p*.5+.5;vL=v-vec2(px.x,0.);vR=v+vec2(px.x,0.);vT=v+vec2(0.,px.y);vB=v-vec2(0.,px.y);gl_Position=vec4(p,0.,1.);}";

const SMOKE_HEAD = `precision highp float;precision highp sampler2D;varying vec2 v,vL,vR,vT,vB;
`;

const SMOKE_NOISE = `float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
`;

const SMOKE_SHADERS = {
  curl: SMOKE_HEAD + "uniform sampler2D u;void main(){float L=texture2D(u,vL).y,R=texture2D(u,vR).y,T=texture2D(u,vT).x,B=texture2D(u,vB).x;gl_FragColor=vec4(.5*(R-L-T+B),0.,0.,1.);}",
  vort: SMOKE_HEAD + "uniform sampler2D u,c;uniform float k,dt;void main(){float L=texture2D(c,vL).x,R=texture2D(c,vR).x,T=texture2D(c,vT).x,B=texture2D(c,vB).x,C=texture2D(c,v).x;vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+1e-4;f*=k*C;f.y*=-1.;vec2 w=texture2D(u,v).xy+f*dt;gl_FragColor=vec4(clamp(w,-1000.,1000.),0.,1.);}",
  force: SMOKE_HEAD + SMOKE_NOISE + "uniform sampler2D u,d,m;uniform float dt,t,asp,buoy,rad;uniform vec2 a,b,force;void main(){vec2 w=texture2D(u,v).xy;float den=texture2D(d,v).r;float mk=texture2D(m,v).r;vec2 q=vec2(v.x*asp,v.y);w.y+=den*(1.-mk)*buoy*dt;vec2 nz=vec2(fbm(q*5.+vec2(t*.4,0.))-.5,fbm(q*5.+vec2(5.,t*.4))-.5);w+=nz*mk*(1.-mk)*4.*380.*dt+vec2(0.,mk*(1.-mk)*4.*260.*dt);w*=exp(-dt*2.5*smoothstep(.5,1.,mk));vec2 pa=(v-a)*vec2(asp,1.),ba=(b-a)*vec2(asp,1.);float s=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);float e=length(pa-ba*s);w+=force*exp(-e*e/(rad*rad));gl_FragColor=vec4(w,0.,1.);}",
  div: SMOKE_HEAD + "uniform sampler2D u;void main(){float L=texture2D(u,vL).x,R=texture2D(u,vR).x,T=texture2D(u,vT).y,B=texture2D(u,vB).y;vec2 C=texture2D(u,v).xy;if(vL.x<0.)L=-C.x;if(vR.x>1.)R=-C.x;if(vT.y>1.)T=-C.y;if(vB.y<0.)B=-C.y;gl_FragColor=vec4(.5*(R-L+T-B),0.,0.,1.);}",
  clr: SMOKE_HEAD + "uniform sampler2D p;uniform float k;void main(){gl_FragColor=k*texture2D(p,v);}",
  pres: SMOKE_HEAD + "uniform sampler2D p,dv;void main(){float L=texture2D(p,vL).x,R=texture2D(p,vR).x,T=texture2D(p,vT).x,B=texture2D(p,vB).x;gl_FragColor=vec4((L+R+B+T-texture2D(dv,v).x)*.25,0.,0.,1.);}",
  grad: SMOKE_HEAD + "uniform sampler2D p,u;void main(){float L=texture2D(p,vL).x,R=texture2D(p,vR).x,T=texture2D(p,vT).x,B=texture2D(p,vB).x;gl_FragColor=vec4(texture2D(u,v).xy-vec2(R-L,T-B),0.,1.);}",
  adv: SMOKE_HEAD + "uniform sampler2D u,s;uniform vec2 vpx;uniform float dt,diss;void main(){vec2 c=v-dt*texture2D(u,v).xy*vpx;gl_FragColor=texture2D(s,c)/(1.+diss*dt);}",
  src: SMOKE_HEAD + SMOKE_NOISE + "uniform sampler2D d,m;uniform float t,asp,feed,inn;void main(){vec2 q=vec2(v.x*asp,v.y);float den=texture2D(d,v).r;float mk=texture2D(m,v).r;float b0=fbm(q*5.+vec2(t*.05,-t*.2));float target=mk*(.35+.9*b0*b0)*inn;gl_FragColor=vec4(mix(den,max(den,target),feed),0.,0.,1.);}",
  show: SMOKE_HEAD + "uniform sampler2D d;uniform vec2 dpx;uniform vec3 bg;void main(){float D=texture2D(d,v).r;float dx=texture2D(d,v+vec2(dpx.x,0.)).r-texture2D(d,v-vec2(dpx.x,0.)).r;float dy=texture2D(d,v+vec2(0.,dpx.y)).r-texture2D(d,v-vec2(0.,dpx.y)).r;vec3 nrm=normalize(vec3(-dx,-dy,.12));float lit=clamp(dot(nrm,normalize(vec3(-.3,.6,.75)))*.25+.8,.62,1.08);float a=1.-exp(-D*2.6);gl_FragColor=vec4(bg+vec3(.94,.95,.97)*a*lit,1.);}"
};

export function Smoke({
  word: e,
  label: t,
  still: n = false,
  font: r = "1000 100px \"Ysabeau Variable\", sans-serif",
  className: i
}) {
  let a = React.useRef(null);
  let o = React.useRef(null);
  React.useEffect(() => {
    let t = a.current;
    let i = o.current;
    if (!t || !i) {
      return;
    }
    let s = document.createElement("canvas");
    let c = s.getContext("2d");
    if (!c) {
      return;
    }
    let l = {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false
    };
    let u = i.getContext("webgl2", l);
    let d = 0;
    let f = 0;
    let p = 0;
    if (u) {
      let e = u;
      if (e.getExtension("EXT_color_buffer_float") || e.getExtension("EXT_color_buffer_half_float")) {
        d = e.RGBA16F;
        f = e.HALF_FLOAT;
        p = e.LINEAR;
      } else {
        u = null;
      }
    }
    if (!u) {
      let e = i.getContext("webgl", l);
      let t = e && e.getExtension("OES_texture_half_float");
      if (e && t) {
        u = e;
        d = e.RGBA;
        f = t.HALF_FLOAT_OES;
        p = e.getExtension("OES_texture_half_float_linear") ? e.LINEAR : e.NEAREST;
      }
    }
    let m = 0;
    let h = 0;
    let g = 0;
    let _ = false;
    let v = 0;
    let y = 0;
    let b = 0;
    let x = false;
    let S = false;
    let C = 0;
    let w = 0;
    let T = 0;
    let E = false;
    let ee = [0, 0];
    let D = [0, 0];
    let te = [0, 0];
    let ne = false;
    function re(t, n) {
      s.width = t;
      s.height = n;
      let i = c;
      let a = t / m;
      i.setTransform(a, 0, 0, a, 0, 0);
      i.fillStyle = "#000";
      i.fillRect(0, 0, m, h);
      i.font = r;
      let o = i.measureText(e);
      let l = o.actualBoundingBoxAscent || 70;
      let u = Math.min(m * 0.86 * 100 / o.width, h * 0.58 * 100 / l);
      i.font = r.replace("100px", `${u.toFixed(1)}px`);
      i.textAlign = "center";
      i.textBaseline = "alphabetic";
      i.fillStyle = "#fff";
      i.shadowColor = "#fff";
      i.shadowBlur = u * 0.05 * a;
      i.fillText(e, m / 2, h - Math.max(h * 0.1, (h - l * u / 100) * 0.22));
    }
    let ie = {};
    let ae = false;
    let oe = null;
    let O = null;
    let k = null;
    let se = null;
    let ce = null;
    let le = null;
    let ue = [];
    if (u) {
      let e = u;
      let t = (t, n) => {
        let r = e.createShader(t);
        e.shaderSource(r, n);
        e.compileShader(r);
        return r;
      };
      ae = true;
      for (let n of Object.keys(SMOKE_SHADERS)) {
        let r = e.createProgram();
        e.attachShader(r, t(e.VERTEX_SHADER, SMOKE_VERTEX));
        e.attachShader(r, t(e.FRAGMENT_SHADER, SMOKE_SHADERS[n]));
        e.linkProgram(r);
        if (!e.getProgramParameter(r, e.LINK_STATUS)) {
          ae = false;
          break;
        }
        let i = {};
        ie[n] = {
          p: r,
          a: e.getAttribLocation(r, "p"),
          u: t => t in i ? i[t] : i[t] = e.getUniformLocation(r, t)
        };
      }
      if (ae) {
        e.bindBuffer(e.ARRAY_BUFFER, e.createBuffer());
        e.bufferData(e.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), e.STATIC_DRAW);
        oe = e.createTexture();
      }
    }
    function A(e, t) {
      let n = u;
      let r = n.createTexture();
      n.bindTexture(n.TEXTURE_2D, r);
      n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, p);
      n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, p);
      n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE);
      n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
      n.texImage2D(n.TEXTURE_2D, 0, d, e, t, 0, n.RGBA, f, null);
      let i = n.createFramebuffer();
      n.bindFramebuffer(n.FRAMEBUFFER, i);
      n.framebufferTexture2D(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, r, 0);
      if (n.checkFramebufferStatus(n.FRAMEBUFFER) !== n.FRAMEBUFFER_COMPLETE) {
        ae = false;
      }
      n.viewport(0, 0, e, t);
      n.clearColor(0, 0, 0, 1);
      n.clear(n.COLOR_BUFFER_BIT);
      let a = {
        t: r,
        f: i,
        w: e,
        h: t
      };
      ue.push(a);
      return a;
    }
    function de(e, t) {
      let n = {
        r: A(e, t),
        w: A(e, t),
        swap: () => [n.r, n.w] = [n.w, n.r]
      };
      return n;
    }
    function fe() {
      let e = u;
      for (let t of ue.splice(0)) {
        e.deleteTexture(t.t);
        e.deleteFramebuffer(t.f);
      }
    }
    function pe(e, t, n, r, i, a) {
      let o = u;
      let s = ie[e];
      o.bindFramebuffer(o.FRAMEBUFFER, t ? t.f : null);
      o.viewport(0, 0, n, r);
      o.useProgram(s.p);
      o.enableVertexAttribArray(s.a);
      o.vertexAttribPointer(s.a, 2, o.FLOAT, false, 0, 0);
      o.uniform2f(s.u("px"), 1 / n, 1 / r);
      let c = 0;
      for (let e in i) {
        o.activeTexture(o.TEXTURE0 + c);
        o.bindTexture(o.TEXTURE_2D, i[e]);
        o.uniform1i(s.u(e), c++);
      }
      for (let e in a) {
        let t = a[e];
        if (typeof t == "number") {
          o.uniform1f(s.u(e), t);
        } else if (t.length === 2) {
          o.uniform2f(s.u(e), t[0], t[1]);
        } else {
          o.uniform3f(s.u(e), t[0], t[1], t[2]);
        }
      }
      o.drawArrays(o.TRIANGLE_STRIP, 0, 4);
    }
    function me() {
      if (ne) {
        return;
      }
      m = Math.max(1, t.clientWidth);
      h = Math.max(1, t.clientHeight);
      let e = Math.min(window.devicePixelRatio || 1, 1.5);
      let r = i;
      r.width = Math.round(m * e);
      r.height = Math.round(h * e);
      let a = function (e, t) {
        let n = e / t;
        let r = Math.min(420, Math.max(160, Math.round(t)));
        return {
          vw: Math.max(8, Math.round(128 * n)),
          vh: 128,
          dw: Math.max(8, Math.round(r * n)),
          dh: r
        };
      }(m, h);
      if (u && ae && oe) {
        let e = u;
        re(a.dw, a.dh);
        e.bindTexture(e.TEXTURE_2D, oe);
        e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, true);
        e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, s);
        e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, false);
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR);
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR);
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE);
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
        fe();
        O = de(a.vw, a.vh);
        se = de(a.vw, a.vh);
        k = de(a.dw, a.dh);
        ce = A(a.vw, a.vh);
        le = A(a.vw, a.vh);
        if (n) {
          (function () {
            b = 1;
            for (let e = 0; e < 180; e++) {
              y += 1 / 60;
              he(1 / 60);
            }
          })();
        }
      } else {
        re(r.width, r.height);
      }
      ge();
    }
    function he(e) {
      if (!u || !ae || !O || !k || !se || !ce || !le || !oe) {
        return;
      }
      let t = O.r.w;
      let n = O.r.h;
      let r = t / n;
      let i = E ? te : [0, 0];
      E = false;
      pe("curl", ce, t, n, {
        u: O.r.t
      }, {});
      pe("vort", O.w, t, n, {
        u: O.r.t,
        c: ce.t
      }, {
        k: 9,
        dt: e
      });
      O.swap();
      pe("force", O.w, t, n, {
        u: O.r.t,
        d: k.r.t,
        m: oe
      }, {
        dt: e,
        t: y,
        asp: r,
        buoy: 110,
        rad: 0.09,
        a: ee,
        b: D,
        force: [i[0] * t * 1.6, i[1] * n * 1.6]
      });
      O.swap();
      pe("div", le, t, n, {
        u: O.r.t
      }, {});
      pe("clr", se.w, t, n, {
        p: se.r.t
      }, {
        k: 0.8
      });
      se.swap();
      for (let e = 0; e < 20; e++) {
        pe("pres", se.w, t, n, {
          p: se.r.t,
          dv: le.t
        }, {});
        se.swap();
      }
      pe("grad", O.w, t, n, {
        p: se.r.t,
        u: O.r.t
      }, {});
      O.swap();
      pe("adv", O.w, t, n, {
        u: O.r.t,
        s: O.r.t
      }, {
        vpx: [1 / t, 1 / n],
        dt: e,
        diss: 0.35
      });
      O.swap();
      pe("adv", k.w, k.r.w, k.r.h, {
        u: O.r.t,
        s: k.r.t
      }, {
        vpx: [1 / t, 1 / n],
        dt: e,
        diss: 1.3
      });
      k.swap();
      pe("src", k.w, k.r.w, k.r.h, {
        d: k.r.t,
        m: oe
      }, {
        t: y,
        asp: r,
        feed: 1 - Math.exp(-e / 0.45),
        inn: b
      });
      k.swap();
    }
    function ge() {
      let e = i;
      if (u && ae && k) {
        pe("show", null, e.width, e.height, {
          d: k.r.t
        }, {
          dpx: [1 / k.r.w, 1 / k.r.h],
          bg: [0, 0, 0]
        });
        return;
      }
      let t = e.getContext("2d");
      if (t) {
        t.fillStyle = "#000";
        t.fillRect(0, 0, e.width, e.height);
        t.filter = `blur(${Math.round(e.width / 300)}px)`;
        t.globalAlpha = 0.85;
        t.drawImage(s, 0, 0, e.width, e.height);
        t.globalAlpha = 1;
        t.filter = "none";
      }
    }
    function _e(e) {
      g = 0;
      if (!_ || ne) {
        return;
      }
      let t = v ? Math.min((e - v) / 1000, 0.025) : 1 / 60;
      v = e;
      y += t;
      b = function (e, t, n, r) {
        return t + (e - t) * Math.exp(-Math.min(n, 0.1) / r);
      }(b, +!!x, t, 0.9);
      he(t);
      ge();
      g = requestAnimationFrame(_e);
    }
    function ve() {
      if (!(g || n)) {
        v = 0;
        g = requestAnimationFrame(_e);
      }
    }
    function j(e) {
      let t = i.getBoundingClientRect();
      let n = (e.clientX - t.left) / t.width;
      let r = 1 - (e.clientY - t.top) / t.height;
      let a = performance.now();
      if (S) {
        let e = Math.max((a - T) / 1000, 1 / 120);
        let i = (n - C) / e;
        let o = (r - w) / e;
        let s = Math.hypot(i * (t.width / t.height), o);
        if (s > MAX_SPEED) {
          i *= MAX_SPEED / s;
          o *= MAX_SPEED / s;
        }
        if (!E) {
          ee = [C, w];
        }
        D = [n, r];
        te = [limit(i, -16, 16), o];
        E = true;
      }
      C = n;
      w = r;
      T = a;
      S = true;
    }
    function M() {
      S = false;
    }
    let ye = new IntersectionObserver(e => {
      for (let t of e) {
        if (_ = t.isIntersecting) {
          x = true;
          if (n) {
            ge();
          } else {
            ve();
          }
        }
      }
    }, {
      threshold: 0.15
    });
    ye.observe(t);
    let be = new ResizeObserver(me);
    be.observe(t);
    me();
    document.fonts.load(r, e).then(me, () => {});
    i.addEventListener("pointermove", j);
    i.addEventListener("pointerleave", M);
    i.addEventListener("pointercancel", M);
    return () => {
      ne = true;
      ye.disconnect();
      be.disconnect();
      if (g) {
        cancelAnimationFrame(g);
      }
      i.removeEventListener("pointermove", j);
      i.removeEventListener("pointerleave", M);
      i.removeEventListener("pointercancel", M);
      if (u && ae) {
        fe();
      }
      u?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [n, e, r]);
  return jsx("div", {
    ref: a,
    className: cn("smoke", i),
    role: "img",
    "aria-label": t,
    "data-cursor": "Blow",
    children: jsx("canvas", {
      ref: o
    }, `${n}${e}${r}`)
  });
}
