/* Cognitoo prototype: shared data and helpers.
   Everything is saved in the browser (localStorage). No server, no real accounts. */

const STORAGE_KEY = "cognitoo-prototype";
const PASS_MARK = 0.5; // share of quiz answers needed to finish a step

const SKILLS = [
  {
    id: "excel",
    name: "Excel for Work",
    blurb: "Enter data, use formulas, sort lists and build simple charts for daily tasks.",
    steps: [
      {
        title: "Cells, rows and columns", minutes: 20,
        lesson: [
          "A spreadsheet is a grid. Each box is a cell, and its address is the column letter followed by the row number, such as B3.",
          "Rows run across the sheet and columns run down it. Click a cell to select it, type your data, then press Enter to move to the next row."
        ],
        tip: "Keep one type of data in each column, for example dates in one column and prices in another.",
        quiz: [
          { q: "What is the address of the cell in column C, row 5?", options: ["5C", "C5", "CC5"], answer: 1 },
          { q: "Which key moves you to the next row after typing?", options: ["Tab", "Escape", "Enter"], answer: 2 }
        ]
      },
      {
        title: "Basic formulas", minutes: 25,
        lesson: [
          "A formula always starts with an equals sign. For example, =A1+B1 adds the values in A1 and B1.",
          "To add a whole range, use SUM: =SUM(B2:B10) adds every cell from B2 to B10. AVERAGE works the same way and gives you the mean."
        ],
        tip: "If a cell shows the formula text instead of the result, check that you did not type a space before the equals sign.",
        quiz: [
          { q: "Which formula adds the cells from B2 to B10?", options: ["=B2:B10", "=SUM(B2:B10)", "SUM B2 to B10"], answer: 1 },
          { q: "Which sign must every formula start with?", options: ["#", "$", "="], answer: 2 }
        ]
      },
      {
        title: "Sorting and filtering", minutes: 25,
        lesson: [
          "Sorting puts rows in order, such as A to Z or smallest to largest. Filtering hides the rows that do not match a rule, such as showing only one city.",
          "Select your table and open the Data tab to find Sort and Filter. Filtering does not delete anything. It only hides rows until you clear the filter."
        ],
        tip: "Include the header row when you select a table, so Excel knows the column names.",
        quiz: [
          { q: "What does a filter do to rows that do not match?", options: ["Deletes them", "Moves them to another sheet", "Hides them"], answer: 2 },
          { q: "You want to see the sales of one city only. What should you use?", options: ["Sum", "Filter", "Delete"], answer: 1 }
        ]
      },
      {
        title: "Simple charts", minutes: 30,
        lesson: [
          "A chart turns numbers into a picture. Use a column chart to compare amounts and a line chart to show change over time.",
          "Select your data, including the headers, then choose Insert and pick a chart. Give the chart a clear title so readers know what they are looking at."
        ],
        tip: "Use one chart for one message. If you have two messages, make two charts.",
        quiz: [
          { q: "Which chart shows change over time best?", options: ["Text box", "Line chart", "Pie chart"], answer: 1 },
          { q: "What should every chart have?", options: ["A background image", "Three colors", "A clear title"], answer: 2 }
        ]
      }
    ]
  },
  {
    id: "service",
    name: "Customer Service",
    blurb: "Listen, speak clearly, solve problems and close every conversation well.",
    steps: [
      {
        title: "Listening first", minutes: 20,
        lesson: [
          "Customers want to feel heard before they want a solution. Let them finish speaking and do not interrupt.",
          "Repeat the problem in your own words, for example: \"So the order arrived late and the box was damaged.\" This shows that you understand and lets the customer correct you."
        ],
        tip: "Take short notes while the customer speaks, so you never ask the same question twice.",
        quiz: [
          { q: "What should you do first when a customer is upset?", options: ["Explain the company rules", "Listen without interrupting", "Transfer the call"], answer: 1 },
          { q: "Why do you repeat the problem in your own words?", options: ["To fill time", "To end the call faster", "To show you understand"], answer: 2 }
        ]
      },
      {
        title: "Clear and polite language", minutes: 20,
        lesson: [
          "Use short sentences and simple words. Avoid technical terms that the customer may not know.",
          "Polite phrases such as \"I understand\" and \"Thank you for waiting\" lower the tension. Keep your tone calm, even if the customer is not calm."
        ],
        tip: "Say what you can do, not what you cannot do. Say \"I can check this for you\" instead of \"That is not my job\".",
        quiz: [
          { q: "Which sentence is the best choice?", options: ["That is not my job.", "I can check this for you.", "You should have read the policy."], answer: 1 },
          { q: "How should you speak to an angry customer?", options: ["Calmly and clearly", "Louder", "Very fast"], answer: 0 }
        ]
      },
      {
        title: "Solving the problem", minutes: 25,
        lesson: [
          "Start with the facts: what happened, when it happened and what the customer wants. Then offer a solution that you can really deliver.",
          "If you cannot fix the problem yourself, explain who can and when the customer will hear back. Never promise something you are unsure about."
        ],
        tip: "Write down the time you promised and keep it. A call back at the agreed time builds trust.",
        quiz: [
          { q: "What should you do if you cannot solve the problem yourself?", options: ["Say nothing", "Blame another team", "Explain who can help and when"], answer: 2 },
          { q: "Which promise is the safest?", options: ["The fastest one", "One you are sure you can keep", "The biggest one"], answer: 1 }
        ]
      },
      {
        title: "Closing the conversation", minutes: 20,
        lesson: [
          "Summarize what you did and what happens next. This avoids confusion later.",
          "Ask if there is anything else you can help with, and thank the customer for their time. A good ending can improve a bad start."
        ],
        tip: "Record the case in your system right after the call, while the details are fresh.",
        quiz: [
          { q: "What should you do at the end of a call?", options: ["Summarize the next steps", "Hang up quickly", "Start a new topic"], answer: 0 },
          { q: "When should you record the case?", options: ["At the end of the week", "Never", "Right after the call"], answer: 2 }
        ]
      }
    ]
  },
  {
    id: "marketing",
    name: "Digital Marketing Basics",
    blurb: "Find your audience, pick a channel, write a clear post and read the results.",
    steps: [
      {
        title: "Know your audience", minutes: 20,
        lesson: [
          "Marketing works when you know who you are talking to. Think about their age, job, interests and the problems they want to solve.",
          "A simple audience profile has three parts: who they are, what they need and where they spend time online."
        ],
        tip: "Talk to five real customers. It is faster and cheaper than guessing.",
        quiz: [
          { q: "What is the first step in marketing?", options: ["Buy ads", "Design a logo", "Know your audience"], answer: 2 },
          { q: "Which of these belongs in an audience profile?", options: ["Your budget", "Where they spend time online", "Your office address"], answer: 1 }
        ]
      },
      {
        title: "Choosing a channel", minutes: 25,
        lesson: [
          "A channel is a place where you reach people, such as Facebook, Instagram, email or WhatsApp.",
          "Choose the channel that your audience already uses every day. It is better to do one channel well than five channels badly."
        ],
        tip: "Start with one channel for one month before you add another.",
        quiz: [
          { q: "How should you choose a channel?", options: ["Pick what is trending", "Go where your audience already is", "Pick the cheapest one only"], answer: 1 },
          { q: "How many channels should a beginner start with?", options: ["All of them", "Ten", "One"], answer: 2 }
        ]
      },
      {
        title: "Writing a good post", minutes: 25,
        lesson: [
          "A good post has one clear message, a short text and a call to action, such as \"Message us to order\".",
          "Use simple words and a clear image. Post at the times when your audience is online."
        ],
        tip: "Read your post aloud. If you run out of breath, it is too long.",
        quiz: [
          { q: "What is a call to action?", options: ["A long description", "A clear next step for the reader", "A discount"], answer: 1 },
          { q: "How many messages should one post have?", options: ["Five", "As many as possible", "One"], answer: 2 }
        ]
      },
      {
        title: "Measuring results", minutes: 20,
        lesson: [
          "Numbers show what works. Two common numbers are reach, which is how many people saw the post, and clicks, which is how many people took action.",
          "Check your numbers every week. Repeat what worked and stop what did not."
        ],
        tip: "Write the result of every post in a simple table so you can compare them.",
        quiz: [
          { q: "What does reach measure?", options: ["How many people saw the post", "How many people bought", "How many posts you made"], answer: 0 },
          { q: "How often should you check your numbers?", options: ["Never", "Every week", "Once a year"], answer: 1 }
        ]
      }
    ]
  }
];

// Which skill we suggest for each job type on the Skills page
const SUGGESTED = { factory: "excel", retail: "service", office: "excel", delivery: "service", other: "marketing" };
const JOBS = { factory: "Factory or production", retail: "Retail or sales", office: "Office or admin", delivery: "Delivery or transport", other: "Other" };

const App = {
  state() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (e) { return {}; }
  },
  save(s) { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); },
  update(fn) { const s = this.state(); fn(s); this.save(s); return s; },
  reset() { localStorage.removeItem(STORAGE_KEY); },

  // Sends the visitor to the right page if something is missing. Returns the state, or null when it redirects.
  guard(need = {}) {
    const s = this.state();
    if (!s.account || !s.session) { location.replace("index.html"); return null; }
    if (need.profile && !s.profile) { location.replace("setup.html"); return null; }
    if (need.skill && !s.skillId) { location.replace("skills.html"); return null; }
    return s;
  },

  skill(id) { return SKILLS.find((k) => k.id === id); },

  // Look up a step by its id, for example "excel-2"
  stepById(id) {
    const [skillId, n] = id.split("-");
    const skill = this.skill(skillId);
    return skill && skill.steps[Number(n) - 1] ? { skill, step: skill.steps[Number(n) - 1] } : null;
  },

  // The personal roadmap: beginners get every step, people with some experience skip the first one.
  steps(state) {
    const skill = this.skill(state.skillId);
    const from = state.profile.level === "some" ? 1 : 0;
    const done = state.done || {};
    let currentFound = false;
    return skill.steps.slice(from).map((st, i) => {
      const id = skill.id + "-" + (from + i + 1);
      let status = "locked";
      if (done[id]) status = "done";
      else if (!currentFound) { status = "current"; currentFound = true; }
      return Object.assign({}, st, {
        id, number: i + 1, status,
        score: done[id] ? done[id].score : null,
        days: Math.ceil(st.minutes / state.profile.minutes)
      });
    });
  },

  dateKey(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  },

  // Days in a row with at least one finished step, counting back from today (or yesterday)
  streak(state) {
    const days = new Set(Object.values(state.done || {}).map((d) => d.date));
    const d = new Date();
    if (!days.has(this.dateKey(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (days.has(this.dateKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  },

  esc(text) {
    const el = document.createElement("div");
    el.textContent = text;
    return el.innerHTML;
  },

  // Fills <header id="site-header"> on every page
  header(active) {
    const s = this.state();
    const loggedIn = s.account && s.session;
    const links = [["skills.html", "Skills"], ["roadmap.html", "Roadmap"], ["progress.html", "Progress"]];
    const nav = loggedIn
      ? links.map(([href, label]) => `<a href="${href}"${href === active ? ' aria-current="page"' : ""}>${label}</a>`).join("") +
        `<span class="user">${this.esc(s.account.name)}</span><button type="button" id="logout">Log out</button>`
      : "";
    const header = document.getElementById("site-header");
    header.innerHTML = `<div class="container"><a class="brand" href="${loggedIn ? "roadmap.html" : "index.html"}">Cognitoo</a><nav class="nav" aria-label="Main">${nav}</nav></div>`;
    const logout = document.getElementById("logout");
    if (logout) logout.addEventListener("click", () => { App.update((st) => { st.session = false; }); location.href = "index.html"; });
  }
};
