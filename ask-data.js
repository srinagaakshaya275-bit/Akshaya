/* ==========================================================================
   ASK AKSHAI · the preset questions and answers
   --------------------------------------------------------------------------
   No AI service is called. Everything here is written in advance, using only
   facts that are already on the site. Edit this file to change what it says.

   • question  – the text on the tappable chip (also shown as the visitor's message)
   • keywords  – what the text box looks for. Lower case. Single words match their
                 endings ("creator" also matches "creators"). A phrase counts double.
   • answer    – 2 to 3 sentences. Tokens are filled in from data.js, so they never drift:
                   {email}  your email address as a link
                   {tools}  every tool in the Skills section
                   {ig} {li}  the Instagram and LinkedIn follower growth
                   {ft}  full-time experience, counted live from fullTimeStart below
                   {intern}  internship experience, added up from the internships below
   • more      – true puts the chip behind the "More questions" button
   • links     – the pills under the answer. { label, href } for a link
                 (href "{linkedin}" uses the LinkedIn address from data.js),
                 add open: "CF-001" to open that project's "Read the file" pop-up,
                 add external: true for a link that opens in a new tab.

   If you change a number in data.js, update the matching answer here.
   ========================================================================== */

window.ASK = {
  /* Experience is worked out from these dates, so it stays right as time passes. */
  fullTimeStart: { year: 2025, month: 6 },                    /* joined Masai, June 2025 */
  internships: [                                              /* month ranges, as shown in Experience */
    ["2023-08", "2024-01"], ["2024-02", "2024-06"], ["2024-07", "2024-08"],
    ["2024-09", "2024-12"], ["2024-12", "2025-05"]
  ],

  botName: "AkshAI",
  heading: "Ask AkshAI",
  lede: "Quick answers about my work, taken from this portfolio. Tap a question or type your own. Typos and short forms are fine.",
  greeting: "Hi, I'm AkshAI! Pick a question below or type your own, and I'll answer from what's on this site.",
  placeholder: "Type your question",
  note: "Answers are written in advance from this site. Nothing you type is sent anywhere.",
  emptyHint: "Type a question, or tap one of the suggestions above.",
  fallback: "I don't have a ready answer for that, because I only answer from what's on this site. The quickest way to get a proper reply is to email me.",
  fallbackLink: "Email me",
  moreLabel: "More questions",
  lessLabel: "Fewer questions",

  /* Short forms people type, turned into the full word before matching.
     Add your own: left side is what they type, right side is what it means. */
  shortcuts: {
    yrs: "years", yr: "year", yrz: "years", yeers: "years", yers: "years", yeras: "years", yeer: "year", exp: "experience", xp: "experience", expr: "experience",
    u: "you", ur: "your", r: "are", pls: "please", plz: "please", abt: "about",
    wat: "what", wht: "what", wats: "whats", hw: "how", hv: "have", dont: "do not", cant: "can not",
    edu: "education", qual: "qualification", quals: "qualification", deg: "degree", uni: "university", clg: "college",
    lang: "language", langs: "languages", loc: "location", relo: "relocate", wfh: "work from home",
    np: "notice period", sal: "salary", comp: "compensation", pkg: "package",
    mgr: "manager", mgmt: "management", mktg: "marketing", mkting: "marketing",
    insta: "instagram", ig: "instagram", li: "linkedin", yt: "youtube", soc: "social",
    emal: "email", emial: "email", mial: "email", imail: "email", tem: "team", tems: "teams", teem: "team",
    mail: "email", mob: "phone", ph: "phone", info: "information", ai: "ai"
  },

  /* Real words that look like a keyword with a typo, so they are never "corrected" (remove is not remote). */
  notTypos: ["remove", "removed", "removes", "removal", "even", "never", "caller", "salad"],

  items: [
    {
      id: "years",
      question: "How many years of experience do you have?",
      keywords: ["year", "how long", "how experienced", "how much experience", "total experience", "overall experience", "tenure", "internship", "full time", "fulltime"],
      answer: "I have {ft} of full-time experience, since I joined Masai in June 2025. I also have {intern} of internship experience from college. Together that adds up to around 3 years across full-time roles and internships.",
      links: [
        { label: "See my experience", href: "#experience" }
      ]
    },
    {
      id: "education",
      question: "What's your educational background?",
      keywords: ["education", "study", "studied", "degree", "bba", "college", "university", "vit", "cgpa", "gpa", "graduate", "qualification", "academic", "specialization", "specialisation"],
      answer: "I studied a BBA with a specialization in Digital Marketing at Vellore Institute of Technology (VIT). My CGPA is 9.15 out of 10.",
      links: [
        { label: "See About", href: "#about" }
      ]
    },
    {
      id: "achievement",
      question: "What's your biggest achievement?",
      keywords: ["achievement", "proud", "accomplish", "promotion", "promoted", "biggest", "greatest", "highlight"],
      answer: "My biggest achievement is a double promotion at Masai. I went from Marketing Operations Specialist straight to Associate Marketing Manager in April 2026, skipping the Senior Marketing Specialist level.",
      links: [
        { label: "See my experience", href: "#experience" }
      ]
    },
    {
      id: "ai-orm",
      question: "What have you done in AI search and ORM?",
      keywords: ["ai", "aeo", "geo", "orm", "seo", "serp", "search", "reputation", "answer engine", "ai overview", "sentiment", "crisis", "visibility", "quora", "reddit", "scam"],
      answer: "I work on what people and AI find when they search a brand. At Masai I lead organic brand visibility across search, answer engines, web pages, Quora and Reddit, and before that I owned ORM across platforms. One creator-led program moved AI answers about the brand from doubtful to positive across 7+ offerings.",
      links: [
        { label: "See it in Impact", href: "#impact" },
        { label: "Read the AI case file", href: "#impact", open: "CF-001" }
      ]
    },
    {
      id: "creators",
      question: "How do you run creator campaigns?",
      keywords: ["creator", "influencer", "ugc", "campaign", "collab", "student creators", "leaderboard", "creator in residence"],
      answer: "I run influencer marketing end to end: scouting and negotiating with creators, writing content and building UGC and campaign creatives. In Creator in Residence, 60 students became brand creators for two months, with weekly themes, masterclasses, script reviews and a live leaderboard. It brought 900+ visitors, 300+ bookings and 150+ registrations.",
      links: [
        { label: "See it in Impact", href: "#impact" },
        { label: "Read the creator file", href: "#impact", open: "CF-006" }
      ]
    },
    {
      id: "social",
      question: "How did you grow social media?",
      keywords: ["social", "social media", "instagram", "followers", "grow", "growth", "audience", "content", "youtube", "organic", "posts"],
      answer: "I manage Instagram and LinkedIn, own the monthly content calendars and built recurring series like Monday Motivation, Tech Tips Tuesday, AI News Flash and Masai Wrapped. Instagram grew from {ig} followers and LinkedIn from {li}, organically with no ad spend. My best Instagram post reached 378K and the best LinkedIn post 344K.",
      links: [
        { label: "See it in Impact", href: "#impact" },
        { label: "Read the growth file", href: "#impact", open: "CF-002" }
      ]
    },
    {
      id: "events",
      question: "What offline events have you run?",
      keywords: ["event", "offline", "btl", "guerilla", "guerrilla", "hackathon", "on ground", "onground", "activation", "campus", "orientation"],
      answer: "At Masai I plan and run BTL activations, guerilla campaigns, hackathons and on-ground events end to end. Earlier, as an intern at the Centre for Teaching & Learning, I assisted with event coordination and managed 20+ orientation sessions.",
      links: [
        { label: "See my experience", href: "#experience" }
      ]
    },
    {
      id: "tools",
      question: "Which tools do you use?",
      keywords: ["tool", "software", "stack", "platform", "analytics", "canva", "notion", "jira", "hootsuite", "sprout", "agorapulse", "metabase", "semrush", "ahrefs", "hubspot", "figma", "capcut", "meta business suite", "crm", "automation"],
      answer: "My tools include {tools}. You can see all of them, with their logos, in the Skills section.",
      links: [
        { label: "See all tools", href: "#skills" }
      ]
    },
    {
      id: "role",
      question: "What's your current role?",
      keywords: ["role", "job", "position", "title", "masai", "current", "currently", "work at", "working", "who are you", "what do you do", "associate marketing manager", "marketing operations", "promoted", "company", "employer", "experience"],
      answer: "I'm an Associate Marketing Manager at Masai, a role I've held since April 2026. I run integrated campaigns across digital, social and offline channels, lead organic brand visibility across search and answer engines, and plan BTL activations and on-ground events. Before that I was a Marketing Operations Specialist at Masai from June 2025 to April 2026.",
      links: [
        { label: "See my experience", href: "#experience" }
      ]
    },
    {
      id: "contact",
      question: "How can I contact you?",
      keywords: ["contact", "email", "e mail", "mail", "reach you", "reach out", "get in touch", "hire", "hiring", "linkedin", "resume", "cv", "talk", "connect", "message", "phone", "call", "open to", "opportunit"],
      answer: "You can email me at {email} or find me on LinkedIn. I'm open to full-time roles and marketing projects in ORM, AEO, creators and social. My resume is available to download from this page.",
      links: [
        { label: "Go to Contact", href: "#contact" },
        { label: "LinkedIn", href: "{linkedin}", external: true }
      ]
    },
    {
      id: "languages",
      more: true,
      question: "Which languages do you speak?",
      keywords: ["language", "speak", "hindi", "telugu", "english", "fluent", "bilingual"],
      answer: "I speak English, Hindi and Telugu.",
      links: [
        { label: "See About", href: "#about" }
      ]
    },
    {
      id: "location",
      more: true,
      question: "Where are you based, and would you relocate?",
      keywords: ["relocate", "relocation", "remote", "hybrid", "on site", "onsite", "based", "location", "bangalore", "bengaluru", "city", "where are you", "work from home"],
      answer: "I'm based in Bengaluru, and I'm open to relocating. I'm also open to working remotely or hybrid.",
      links: [
        { label: "Go to Contact", href: "#contact" }
      ]
    },
    {
      id: "openroles",
      more: true,
      question: "Are you open to full-time roles?",
      keywords: ["open to", "full time", "fulltime", "freelance", "looking for", "seeking", "job offer", "opportunities"],
      answer: "Yes, I'm open to full-time roles and marketing projects in ORM, AEO, creators and social. The best way to reach me is by email at {email}.",
      links: [
        { label: "Go to Contact", href: "#contact" }
      ]
    },
    {
      id: "notice",
      more: true,
      question: "What's your notice period?",
      keywords: ["notice", "notice period", "start date", "when can you start", "joining", "join", "how soon", "availability", "available"],
      answer: "My notice period is 30 days. If you'd like to talk about a start date, email me at {email}.",
      links: [
        { label: "Go to Contact", href: "#contact" }
      ]
    },
    {
      id: "salary",
      more: true,
      question: "What are your salary expectations?",
      keywords: ["salary", "salary expectations", "ctc", "compensation", "pay", "package", "stipend"],
      answer: "I'm happy to discuss salary by email or on a call. You can reach me at {email}.",
      links: [
        { label: "Go to Contact", href: "#contact" }
      ]
    },
    {
      id: "team",
      more: true,
      question: "Have you managed a team or worked with agencies?",
      keywords: ["team", "team size", "lead a team", "manage a team", "team management", "agency", "agencies", "vendor", "vendors"],
      answer: "Yes, I have managed a team and worked with agencies and vendors. At Masai I coordinate content, design and growth across digital, social and offline campaigns.",
      links: [
        { label: "See my experience", href: "#experience" }
      ]
    }
  ]
};
