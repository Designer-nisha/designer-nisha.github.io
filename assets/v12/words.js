export const person = {
  name: "Nishanthini S",
  short: "Nisha",
  role: "Product designer",
  city: "Chennai",
  email: "thedesignernisha@gmail.com"
};

export const links = {
  email: `mailto:${person.email}`,
  linkedin: "https://www.linkedin.com/in/thedesignernisha",
  behance: "https://www.behance.net/nishanthinidesign",
  github: "https://github.com/Designer-nisha",
  tokendrift: "https://github.com/Designer-nisha/tokendrift",
  resume: "resume.pdf",
  glidePrototype: "glide/index.html",
  giottusPrototype: "https://embed.figma.com/proto/cdPuDVCvcmg6Gt86I4gwOw/Giottus-final-design?node-id=551-1119&scaling=scale-down&content-scaling=fixed&page-id=551%3A898&starting-point-node-id=551%3A1119&embed-host=share"
};

export const projects = [{
  id: "glide",
  name: "Glide",
  word: "Money",
  line: "A money agent that pays your bills, inside limits you set.",
  proof: "A working prototype you can try",
  meta: "AI product, fintech"
}, {
  id: "giottus",
  name: "Giottus Futures",
  word: "Trading",
  line: "Crypto trading that doesn’t depend on seeing red and green.",
  proof: "Placing an order went from 102 seconds to 34",
  meta: "Fintech, accessibility"
}, {
  id: "tokendrift",
  name: "TokenDrift",
  word: "Code",
  line: "Spellcheck for design, inside the code editor.",
  proof: "Live and open source on GitHub",
  meta: "Developer tool, design systems"
}, {
  id: "metro",
  name: "Chennai Metro",
  word: "Trains",
  line: "Shows you which coach has space, before the doors open.",
  proof: "7 of 8 people understood it within 5 seconds",
  meta: "Public transport, accessibility"
}, {
  id: "sanchar",
  name: "Sanchar Saathi",
  word: "Safety",
  line: "Help with a lost phone or a scam call, without the maze.",
  proof: "35% faster, and 42% easier to find things",
  meta: "Government service, plain design"
}];

export const projectById = Object.fromEntries(projects.map(e => [e.id, e]));

export const skills = [{
  name: "Fintech",
  note: "Trading, payments, bills"
}, {
  name: "Accessibility",
  note: "WCAG 2.1 AA, IS 17802"
}, {
  name: "Design systems",
  note: "Tokens, parts, rules"
}, {
  name: "AI products",
  note: "Agents people can trust"
}, {
  name: "Developer tools",
  note: "TypeScript, VS Code"
}, {
  name: "Research",
  note: "Interviews, audits, data"
}];

export const tools = ["Figma", "Figma Make", "Photoshop", "Illustrator", "InDesign", "After Effects", "HTML and CSS", "TypeScript", "Midjourney", "Gemini", "Claude"];

export const helloWords = {
  start: {
    hello: "Hi, I’m Nisha.",
    line: "I make messy things feel clear.",
    hard: "People bring me something messy.",
    easy: "I stay with it until it feels like this."
  },
  mess: {
    scatter: "Every project starts as a mess.",
    line: "So I put things in a line.",
    circle: "I look at it from every side.",
    arc: "Then I cut.",
    five: "Until only the good part is left.",
    count: "Five projects.",
    show: "Let me show you."
  }
};

export const glideWords = {
  easy: "Paying is easy.",
  hard: "Deciding is not.",
  ask: "Pay all of it? Pay now? Is this bill even right?",
  meet: "So I designed Glide. It watches your bills, and it knows when to stop and ask.",
  dialTitle: "Most apps give you a switch.",
  dialTitle2: "I gave you a dial.",
  modes: [{
    key: "suggest",
    name: "Suggest",
    who: "You pay",
    say: "Suggest. It tells you what it would do. You decide."
  }, {
    key: "act",
    name: "Act",
    who: "It pays",
    say: "Act. The bill is inside your limit, so Glide pays it for you."
  }, {
    key: "ask",
    name: "Ask",
    who: "It asks",
    say: "Ask. This one is too big. Glide stops, and waits for you."
  }],
  shots: {
    meet: "Glide found a bill that is 32 percent higher than usual, and held it",
    suggest: "Practice mode. Glide suggests paying a 1,299 rupee broadband bill, with Skip and Pay buttons",
    act: "Glide plans to pay 18,400 rupees in full on 4 December, inside the limit",
    ask: "Glide asks for approval to pay 31,250 rupees, above the 25,000 rupee limit"
  },
  proof: "And it isn’t a picture. You can use it."
};

export const giottusWords = {
  word: "buy",
  title1: "Green is buy. Red is sell.",
  title2: "Now find the word.",
  title3: "So I gave them a switch.",
  say1: "In trading, colour tells you what to press. You can see the word.",
  say1grey: "In trading, colour tells you what to press. You turned colour off, so the word is gone.",
  say2: "About 1 in 12 men see something like this.",
  say3: "Flip it. The whole website will follow.",
  count: "To place one order, people needed",
  count2: "Now one order takes",
  before: 102,
  after: 34,
  unit: "seconds",
  say4: "One screen now, not three. That gave people their time back.",
  plate: "A round picture made of dots. The word buy is drawn in green dots on red dots."
};

export const tokenWords = {
  wrong: ["Spel", "check."],
  letter: "l",
  title2: "For design.",
  say1: "A wrong colour in code is like a spelling mistake. Nobody notices.",
  say2: "So I built a tool that does. This is what it sees.",
  press: "Press anything with dots under it.",
  done: "Zero. And nobody had to remember anything.",
  left: ["Clean. Every value has its name back.", "One more.", "Two left.", "Three left.", "Four left.", "Five values lost their names."],
  score: "Drift score",
  scores: [0, 10, 18, 26, 34, 42],
  again: "Break it again",
  values: [{
    raw: "#2563eb",
    fix: "var(--color-primary)",
    note: "This blue has a name",
    fresh: false
  }, {
    raw: "16px",
    fix: "var(--spacing-md)",
    note: "This size has a name",
    fresh: false
  }, {
    raw: "24px",
    fix: "var(--spacing-lg)",
    note: "This one too",
    fresh: false
  }, {
    raw: "8px",
    fix: "var(--radius-sm)",
    note: "No name yet. Give it one",
    fresh: true
  }, {
    raw: "#ffffff",
    fix: "var(--color-white)",
    note: "Even white has a name",
    fresh: false
  }]
};

export const metroWords = {
  title: {
    en: "Which coach has space?",
    ta: "எந்தப் பெட்டியில் இடம் இருக்கிறது?",
    hi: "किस डिब्बे में जगह है?"
  },
  langs: [{
    key: "en",
    name: "English"
  }, {
    key: "ta",
    name: "தமிழ்"
  }, {
    key: "hi",
    name: "हिन्दी"
  }],
  states: {
    full: {
      dots: 3,
      en: "Full",
      ta: "நிறைந்தது",
      hi: "भरा हुआ"
    },
    some: {
      dots: 2,
      en: "Some space",
      ta: "சிறிது இடம்",
      hi: "थोड़ी जगह"
    },
    empty: {
      dots: 1,
      en: "Empty",
      ta: "காலி",
      hi: "खाली"
    }
  },
  coaches: ["some", "full", "some", "empty"],
  people: [31, 58, 31, 8],
  say1: "Everyone waits at the same door. Then everyone pushes.",
  say2: "So I put the answer on the platform. Pick a coach.",
  pick: {
    full: "Too full. Try another one.",
    some: "You can stand here.",
    empty: "Good choice. You get a seat."
  },
  say3: "And the crowd spreads out. Nobody told them to.",
  proof: "understood it within 5 seconds.",
  proofLabel: "7 of 8 people understood it within 5 seconds",
  say4: "In Tamil, Hindi or English. Or without reading at all."
};

export const sancharWords = {
  title: "You lost your phone.",
  say1: "Your money is in it. Your photos. Your whole life.",
  title2: "And you get this.",
  say2: "CEIR. TAFCOP. RICWIN. These names are real. Which one would you press?",
  clutter: ["CEIR", "TAFCOP", "KYM", "RICWIN", "Chakshu", "KYI", "Login", "User manual", "IMEI?", "FAQ", "Request ID", "Upload FIR copy", "Captcha", "Notice", "Annexure", "Terms", "Know more", "OTP"],
  say3: "So I took things away. Until there was one question.",
  question: "What happened?",
  answers: [{
    key: "lost",
    label: "I lost my phone"
  }, {
    key: "call",
    label: "I got a strange call"
  }, {
    key: "sim",
    label: "A SIM I didn’t buy"
  }],
  steps: {
    lost: [{
      ask: "Let’s block it first.",
      help: "Then nobody can use it. Not even with a new SIM.",
      go: "Block my phone"
    }, {
      ask: "Blocked.",
      help: "If you find it, one press opens it again.",
      go: "Start again"
    }],
    call: [{
      ask: "Did you send any money?",
      help: "Either answer is fine. We help with both.",
      go: "No, I hung up"
    }, {
      ask: "Good. Well done.",
      help: "We’ll check that number, so it can’t call someone else.",
      go: "Start again"
    }],
    sim: [{
      ask: "Which one isn’t yours?",
      help: "These numbers use your name.",
      go: "The one ending in 10"
    }, {
      ask: "Got it.",
      help: "We’ll ask the company to check it and stop it.",
      go: "Start again"
    }]
  },
  voice: "Or just say it",
  heard: "“My phone is gone.”",
  proof: [{
    n: "35%",
    text: "faster to finish a task"
  }, {
    n: "42%",
    text: "easier to find things"
  }],
  say4: "Built around five kinds of people. Also people who don’t read easily."
};

export const aboutWords = {
  left: "The software worked.",
  right: "People still got stuck.",
  say1: "That bothered me. So I became a designer.",
  portrait: "Nisha, drawn in black and white. Long dark hair, a white shirt and a dark jacket.",
  facts: ["Nishanthini S", "Product designer in Chennai"],
  school: "Bachelor of Design at Hindustan Institute of Technology and Science. I finish in 2027.",
  open: "I’m open to work",
  openNote: "in fintech apps and other emerging fields.",
  say2: "Bring me something messy."
};

export const moreWords = {
  one: "One more thing.",
  say1: "Five problems. They look very different.",
  say2: "Steve Jobs said you can only connect the dots looking back. So look back.",
  same: "It was always one idea.",
  say3: "Make the messy thing feel clear.",
  six: "This website is number six.",
  try: "Try to break it.",
  colour: "Take away the colour",
  colourBack: "Bring back the colour",
  motion: "Take away the motion",
  motionBack: "Bring back the motion",
  mouse: "Put down the mouse",
  mouseHelp: "Press Tab, then Enter. Everything works.",
  say4: "It still works. That was the point.",
  go: "Go ahead. I’ll wait.",
  reader: "Turn on a screen reader",
  readerHelp: "Every picture has words. Every button has a name.",
  mouseDone: "See? Everything works."
};

export const endWords = {
  say: "Blow it away. It comes back.",
  sayTouch: "Drag through it. It comes back.",
  smoke: "Nisha, written in smoke",
  ask: "Got something tangled?",
  mail: "Write to me",
  copy: "Copy my email",
  copied: "Copied",
  again: "Watch it again",
  note: "Designed and built by Nisha in Chennai. Every dot is on purpose."
};

const drawingsNote = "These pictures are drawings made for this website, not the final design.";

export const stories = {
  glide: {
    kicker: "AI product · Fintech",
    title: "From bill stress to calm control.",
    intro: "Glide is an AI money agent. It watches your bills, plans each payment and pays it, but only inside limits you choose. Outside them, it stops and asks.",
    facts: [{
      k: "What I did",
      v: "Research, design, identity, prototype"
    }, {
      k: "Made with",
      v: "Figma, React and Vite, Playwright"
    }, {
      k: "Status",
      v: "Working prototype. No real money moves."
    }],
    links: [{
      label: "Try Glide",
      to: "try"
    }, {
      label: "Open it in a new tab",
      href: links.glidePrototype
    }],
    parts: [{
      kind: "text",
      title: "Paying is easy. Deciding is not.",
      body: ["Paying a bill takes one tap. The real work comes before it. Is it safe to pay all of it? Can it wait? Is this bill even right?", "Autopay can’t help with that. It follows a fixed order and pays on a schedule, whatever happens. I wanted something that checks first, explains itself, and acts only within rules you set."]
    }, {
      kind: "points",
      title: "Money is felt, not just counted.",
      intro: "Four findings from research on how people deal with money, and what each one changed.",
      items: [{
        k: "Losing hurts more than winning feels good.",
        v: "So Glide points out costs you can avoid, like interest or a late fee."
      }, {
        k: "We keep money in jars in our heads.",
        v: "So Glide always protects a safety balance you choose."
      }, {
        k: "Too many choices freeze us.",
        v: "So Glide offers a few clear options, not a menu."
      }, {
        k: "We look away from money that worries us.",
        v: "So Glide brings up only what needs you."
      }],
      note: "From work by Kahneman and Tversky, Thaler, Iyengar and Lepper, and Karlsson and others. The effects change from person to person."
    }, {
      kind: "big",
      text: "You should trust Glide exactly as far as it deserves. No further."
    }, {
      kind: "points",
      title: "Six rules keep it in its place.",
      items: [{
        k: "Off until you turn it on.",
        v: "Every feature starts switched off."
      }, {
        k: "Your limits.",
        v: "You decide how much it may pay, and how much must always stay."
      }, {
        k: "Past the limit, it asks.",
        v: "With your PIN, and a clear look at what will happen."
      }, {
        k: "No answer is not a yes.",
        v: "If you don’t reply, nothing moves."
      }, {
        k: "Every action has a reason.",
        v: "“Why?” is always one tap away."
      }, {
        k: "There is always a way back.",
        v: "Undo, pause, or stop Glide completely."
      }]
    }, {
      kind: "pictures",
      title: "Start with limits, not a leap of faith.",
      look: "screen",
      items: [{
        src: "media/glide/o1.webp",
        alt: "Meet Glide: an optional assistant that pays bills inside your rules",
        caption: "Meet Glide. It’s optional."
      }, {
        src: "media/glide/o3.webp",
        alt: "Step 1 of 4: choose what Glide helps with. Everything starts off.",
        caption: "Everything starts off."
      }, {
        src: "media/glide/o5.webp",
        alt: "Step 3 of 4: Glide may pay up to 25,000 rupees and must always leave 10,000",
        caption: "You set the limits."
      }, {
        src: "media/glide/o7.webp",
        alt: "Glide is on, in practice mode for 14 days, so it only suggests",
        caption: "Two weeks of practice first."
      }]
    }, {
      kind: "points",
      title: "A dial, not a switch.",
      intro: "How much Glide does on its own is up to you.",
      items: [{
        k: "Suggest",
        v: "Practice mode. It tells you what it would do. Nothing happens."
      }, {
        k: "Act",
        v: "Inside your limits, for payments you approved before, it pays."
      }, {
        k: "Ask",
        v: "Outside your limits, it stops and waits for you and your PIN."
      }],
      note: "More freedom for Glide always comes with stronger limits and more chances for you to step in."
    }, {
      kind: "pictures",
      title: "A bill becomes a decision, not another reminder.",
      look: "screen",
      items: [{
        src: "media/glide/a1.webp",
        alt: "Asking Glide to pay the credit card bill while it checks the bill and the balance",
        caption: "Ask in your own words."
      }, {
        src: "media/glide/a2.webp",
        alt: "The plan: pay 18,400 rupees in full on 4 December, inside your limit",
        caption: "A plan inside your limits."
      }, {
        src: "media/glide/a2b.webp",
        alt: "Why Glide chose this plan, in a few short reasons",
        caption: "“Why?” is one tap away."
      }, {
        src: "media/glide/a3.webp",
        alt: "31,250 rupees is above the 25,000 rupee limit, so it needs your approval",
        caption: "Above your limit, it asks."
      }]
    }, {
      kind: "pictures",
      title: "A strange bill is held, not paid.",
      look: "screen",
      items: [{
        src: "media/glide/b2.webp",
        alt: "Glide held a power bill that is 32 percent higher than usual",
        caption: "32% higher than usual. Held."
      }, {
        src: "media/glide/b4.webp",
        alt: "Glide drafted a complaint to the power company, ready for you to send",
        caption: "It drafts the complaint."
      }, {
        src: "media/glide/b5.webp",
        alt: "The complaint in progress, with each step and its status",
        caption: "And keeps track of it."
      }],
      note: "Holding a bill can delay a payment that was fine. So a held bill always shows its due date."
    }, {
      kind: "pictures",
      title: "When something goes wrong.",
      look: "screen",
      items: [{
        src: "media/glide/e3.webp",
        alt: "A first bill from a new company: Glide has nothing to compare it with, so it asks",
        caption: "Not sure? It asks."
      }, {
        src: "media/glide/e6.webp",
        alt: "Glide ignored an instruction hidden inside a bill",
        caption: "A bill is read, never obeyed."
      }, {
        src: "media/glide/h3.webp",
        alt: "Glide activity: every action, each with Why and Undo",
        caption: "Every action, with Why and Undo."
      }, {
        src: "media/glide/h4.webp",
        alt: "Glide settings, with Pause Glide at the top",
        caption: "Pause it anytime."
      }],
      note: "A new payee is never paid automatically. No money, no network or low confidence means no action. These safeguards are design proposals. No bank has tested them."
    }, {
      kind: "pictures",
      title: "Spot the patterns. Keep the final say.",
      look: "screen",
      items: [{
        src: "media/glide/s1.webp",
        alt: "Subscriptions: 1,066 rupees a month, and three look unused",
        caption: "Forgotten subscriptions, found."
      }, {
        src: "media/glide/s2.webp",
        alt: "A subscription not opened in 74 days, with pause, cancel and keep",
        caption: "It never cancels on its own."
      }, {
        src: "media/glide/sp3.webp",
        alt: "Spending by category for the month",
        caption: "Where the month went. No judging."
      }]
    }, {
      kind: "text",
      title: "An identity built around you.",
      body: ["The blue-green dot is you. It stays in the middle. The warm arc is Glide, moving around you on your instructions. I call it Guided Orbit.", "The system has 55 components, 64 icons and 5 illustrations."]
    }, {
      kind: "text",
      title: "From Figma to something you can use.",
      body: ["I designed the screens and parts in Figma, then built them in React and Vite. The answers come from simple logic on the device, and Playwright clicks through the flows to check they still work.", "Priya, the person in the prototype, is made up from research. The bank is simulated. Nothing real is paid."]
    }, {
      kind: "text",
      title: "What critique changed.",
      body: ["My first version jumped between separate screens: bill found, check balance, approve. After critique rounds it became one conversation that keeps going, with clear ways back. Fewer jumps. Less noise."]
    }]
  },
  giottus: {
    kicker: "Fintech · Accessibility · Individual project",
    title: "Trading that doesn’t depend on seeing red and green.",
    intro: "I set out to fix the navigation of a crypto futures app. I found a bigger problem. For colour-blind traders it wasn’t just awkward. It was impossible.",
    facts: [{
      k: "Time",
      v: "5 weeks"
    }, {
      k: "What I did",
      v: "Research, audit, design, testing"
    }, {
      k: "Made with",
      v: "Figma, FigJam"
    }],
    links: [{
      label: "Try the Figma prototype",
      href: links.giottusPrototype
    }],
    parts: [{
      kind: "text",
      title: "The brief: orders take too long.",
      body: ["Giottus Futures is a fast trading app. The brief was simple: traders take too long to place an order, so fix the navigation.", "The chart, the order form and your open positions lived in three separate tabs. People jumped between the chart and the order form 4.2 times for every trade. One order took 102 seconds."]
    }, {
      kind: "text",
      title: "The real problem was colour.",
      body: ["Buy was green. Sell was red. Nothing else told them apart: no word, no shape, no icon. Prices going up or down were shown the same way.", "About 1 in 12 men see red and green differently. For them every important button looked the same. One trader I spoke to had stopped using the app, because a wrong guess could cost real money."]
    }, {
      kind: "numbers",
      title: "What I looked at.",
      items: [{
        n: "6",
        text: "traders interviewed"
      }, {
        n: "200+",
        text: "recorded sessions reviewed"
      }, {
        n: "18",
        text: "WCAG 2.1 AA rules failed"
      }],
      note: "The worst failures: colour used alone, and text and controls with too little contrast. I also checked WazirX, CoinDCX and Zebpay. None had a colour-blind mode."
    }, {
      kind: "text",
      title: "First, one screen.",
      body: ["Before touching colour, I fixed the structure. Three tabs became one view: chart, order form and positions, all visible at once. No more jumping.", "That helped with colour too. Once everything had a fixed place, a button could be recognised by where it is, not only by how it looks."]
    }, {
      kind: "pictures",
      title: "Then, three ways to see it.",
      look: "framed",
      items: [{
        src: "media/giottus/before.webp",
        alt: "The old screen: buy and sell told apart only by green and red",
        caption: "Before. Green or red, nothing else."
      }, {
        src: "media/giottus/default.webp",
        alt: "The new single screen with order book, order form, positions and chart",
        caption: "Default. Better contrast, a sign beside every colour."
      }, {
        src: "media/giottus/cvd.webp",
        alt: "Colour-blind mode: blue for buying, yellow for selling",
        caption: "Colour-blind. Blue to buy, yellow to sell."
      }, {
        src: "media/giottus/grey.webp",
        alt: "No-colour mode: buying is a filled button, selling is an outlined one",
        caption: "No colour. Filled to buy, outlined to sell."
      }],
      note: "One design system, three modes, each designed to meet WCAG 2.1 AA and IS 17802 on its own."
    }, {
      kind: "points",
      title: "Decisions that mattered.",
      items: [{
        k: "Blue and yellow, not red and green swapped.",
        v: "Blue and yellow stay different for almost every kind of colour blindness. A red and green swap helps only one kind."
      }, {
        k: "Four signals on every Buy and Sell.",
        v: "A colour, an arrow, a word and a shape. Someone who sees no colour at all can still trade safely."
      }, {
        k: "Set it once.",
        v: "The mode is remembered. After that, it’s simply how the app works."
      }, {
        k: "One part, three looks.",
        v: "Every component has three versions. One switch on the page changes them all."
      }]
    }, {
      kind: "numbers",
      title: "What changed, in testing.",
      items: [{
        n: "102s → 34s",
        text: "to place one order"
      }, {
        n: "15% → 0%",
        text: "of orders given up half way"
      }],
      note: "Measured in a usability test of my prototype, against the app as it was."
    }, {
      kind: "text",
      title: "What I’d do next.",
      body: ["Make the switch unnecessary. The app could read the settings people already chose on their own device, instead of waiting for them to find a button.", "Test again with traders on phones, outside. The no-colour mode was checked on a desktop screen, and bright sun on a phone changes how contrast looks."]
    }]
  },
  tokendrift: {
    kicker: "Developer tool · Design systems · Open source",
    title: "Spellcheck for design.",
    intro: "A design system gives every colour and size a name. Under a deadline, people type the raw value anyway. TokenDrift is a VS Code extension that notices, while you type.",
    facts: [{
      k: "Time",
      v: "3 weeks"
    }, {
      k: "Made with",
      v: "TypeScript, VS Code API, GitHub Actions"
    }, {
      k: "Licence",
      v: "Open source, MIT"
    }],
    links: [{
      label: "See it on GitHub",
      href: links.tokendrift
    }],
    parts: [{
      kind: "text",
      title: "Nobody notices.",
      body: ["Someone writes #2563eb instead of var(--color-primary), or 16px instead of var(--spacing-md). The page looks exactly the same. That’s the problem.", "Each one is tiny. Together they pile up. Picture 40 developers working on 12 products: soon there are hundreds of values without a name, and a design system that exists but isn’t used.", "It isn’t carelessness. Nothing tells anyone. There is no feedback."]
    }, {
      kind: "pictures",
      title: "So I built the feedback.",
      look: "card",
      items: [{
        src: "media/cards/tokendrift-1.webp",
        alt: "A blue colour code with a dotted yellow line under it, and the words: this blue has a name",
        caption: "Yellow dots: this value already has a name."
      }, {
        src: "media/cards/tokendrift-3.webp",
        alt: "Lines of code seen through a round yellow lens",
        caption: "One key swaps in the name."
      }, {
        src: "media/cards/tokendrift-2.webp",
        alt: "A big drift score of 42, with the words: make it zero",
        caption: "One score for the whole team."
      }],
      note: "These pictures are drawings made for this website. The extension itself is on GitHub."
    }, {
      kind: "points",
      title: "How it works.",
      items: [{
        k: "Yellow underline",
        v: "The value matches a token. Hover to see which one. Press Ctrl and full stop to swap it in."
      }, {
        k: "Blue underline",
        v: "No token yet, but the value is used 3 times or more. TokenDrift offers to make one, and writes it for you."
      }, {
        k: "Mark as intentional",
        v: "Not every raw value is a mistake. One click and TokenDrift leaves it alone."
      }, {
        k: "A check on every pull request",
        v: "A GitHub Action runs the same check. Too much drift and it stops the merge, or leaves a comment."
      }, {
        k: "A drift score",
        v: "A small dashboard shows the team’s score, the files that drift most, and the trend."
      }]
    }, {
      kind: "points",
      title: "Why yellow and blue?",
      items: [{
        k: "Yellow, not red.",
        v: "In VS Code red means broken. This code isn’t broken. It could just be better."
      }, {
        k: "Blue for ideas.",
        v: "In VS Code blue means information. Engineers already know that."
      }, {
        k: "The W3C token format.",
        v: "It reads the DTCG format, so it works with Figma Tokens, Style Dictionary and Theo."
      }, {
        k: "A score, not a count.",
        v: "A number from 0 to 100 gives a team something to improve, and a shared idea of what good looks like."
      }]
    }, {
      kind: "numbers",
      title: "Fast enough to forget.",
      items: [{
        n: "< 200 ms",
        text: "to check one file, even with 500+ tokens"
      }]
    }, {
      kind: "text",
      title: "What I’d do differently.",
      body: ["Talk to engineers first. I guessed the rule that suggests a new token after 3 uses. It was too noisy. People saw blue lines on values they meant to keep, and stopped trusting the tool.", "A setting fixed it. A few interviews before writing any code would have got it right from the start."]
    }]
  },
  metro: {
    kicker: "Public transport · Accessibility · In progress",
    title: "Which coach has space?",
    intro: "On a Chennai Metro platform, most people wait at the same doors. When the train comes, everyone pushes into the same coaches. I’m designing a way to see where the space is, before the doors open.",
    facts: [{
      k: "Time",
      v: "6 weeks so far"
    }, {
      k: "Designed for",
      v: "4 kinds of riders"
    }, {
      k: "Status",
      v: "In progress"
    }],
    links: [],
    parts: [{
      kind: "text",
      title: "One question, before the train stops.",
      body: ["When the train is seconds away, people need one answer: where is there space? Not a map. Not a number. Something you get at a glance.", "So every coach shows how full it is, on the platform and in the app, before the train stops."]
    }, {
      kind: "pictures",
      title: "Three levels, three signals.",
      look: "card",
      items: [{
        src: "media/cards/metro-2.webp",
        alt: "Three levels: three dots for full, two for some space, one for empty",
        caption: "Dots you can count."
      }, {
        src: "media/cards/metro-1.webp",
        alt: "A coach packed with dots, labelled Full in heavy letters",
        caption: "Full looks heavy."
      }, {
        src: "media/cards/metro-3.webp",
        alt: "A coach with a few dots, labelled Empty in thin letters",
        caption: "Empty looks light."
      }, {
        src: "media/cards/metro-4.webp",
        alt: "The word empty in Tamil, Hindi and English, with one filled dot",
        caption: "Tamil, Hindi, English."
      }],
      note: `Never colour alone: every level has dots, a word, and a weight. ${drawingsNote}`
    }, {
      kind: "numbers",
      title: "The first test.",
      items: [{
        n: "7 of 8",
        text: "people understood it within 5 seconds, without any explanation"
      }]
    }, {
      kind: "text",
      title: "For everyone on the platform.",
      body: ["The signs work in Tamil, Hindi and English, and without reading at all. I’m also exploring a tactile mode."]
    }]
  },
  sanchar: {
    kicker: "Government service · Plain design · In progress",
    title: "Help, without the maze.",
    intro: "Sanchar Saathi is the government’s website for phone safety. Block a lost phone, report a fraud call, check which SIMs use your name. The help is real. Finding it was the problem.",
    facts: [{
      k: "Time",
      v: "6 weeks so far"
    }, {
      k: "Standard",
      v: "IS 17802, India’s accessibility standard"
    }, {
      k: "Status",
      v: "In progress"
    }],
    links: [],
    parts: [{
      kind: "text",
      title: "Names nobody knows.",
      body: ["The services have names like CEIR, TAFCOP, RICWIN and Chakshu. They are real and they work. But someone who has just lost their phone doesn’t know which one to press.", "Important tasks were four levels deep. People who were worried, or who don’t read easily, got lost on the way."]
    }, {
      kind: "pictures",
      title: "So I started from the person, not the service.",
      look: "card",
      items: [{
        src: "media/cards/sanchar-2.webp",
        alt: "A pile of service names: CEIR, TAFCOP, RICWIN, Chakshu, KYI",
        caption: "Before: pick the right name."
      }, {
        src: "media/cards/sanchar-1.webp",
        alt: "One white circle with the question: what happened?",
        caption: "After: one question."
      }, {
        src: "media/cards/sanchar-3.webp",
        alt: "Dotted rings around a red dot, and the words: just say it",
        caption: "Or just say it."
      }],
      note: drawingsNote
    }, {
      kind: "text",
      title: "What happened?",
      body: ["The new structure starts with one question. Each answer, like “I lost my phone” or “I got a strange call”, leads to a short path of three steps or fewer. The service names are still there, inside, where they belong.", "You can also say it out loud, for people who would rather speak than type."]
    }, {
      kind: "numbers",
      title: "What changed.",
      items: [{
        n: "35%",
        text: "faster to finish a task"
      }, {
        n: "42%",
        text: "easier to find things, across the 20 most common tasks"
      }],
      note: "Built around five kinds of people, including people in rural areas who don’t read easily."
    }]
  }
};

export const quickWords = {
  kicker: "The 30-second version",
  title: "Nisha, in 30 seconds.",
  who: "I’m Nishanthini S, a product designer in Chennai. I make messy things feel clear.",
  facts: [{
    k: "Studying",
    v: "Bachelor of Design, Communication Design. Hindustan Institute of Technology and Science, Chennai. 2023 to 2027."
  }, {
    k: "Open to",
    v: "Work in fintech apps and other emerging fields."
  }],
  work: "Five projects",
  good: "What I’m good at",
  tools: "Tools I use",
  resume: "Download my résumé",
  mail: "Email me",
  read: "Read the story"
};

export const menuWords = {
  title: "Menu",
  chapters: "Chapters",
  start: "Hello",
  about: "About me",
  more: "One more thing",
  end: "Say hello",
  colour: "Colour",
  motion: "Motion",
  motionOn: "Moving",
  motionOff: "Still",
  reach: "Say hello",
  quick: "The 30-second version",
  try: "Try Glide"
};

export const storyWords = {
  film: "See it in the film",
  next: "Next",
  back: "Back to the film"
};

export const tryWords = {
  kicker: "Glide · working prototype",
  title: "Go on. Pay a bill.",
  lead: "This is the real prototype, not a video. Tap anything.",
  note: "Priya, the person in it, is made up. The bank is simulated. No real money moves.",
  open: "Open it in a new tab",
  story: "Read the story",
  frame: "Glide, the working prototype"
};
