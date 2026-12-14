/* ==========================================================================
   ASK AKSHAYA AI · the preset questions and answers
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
   • links     – the pills under the answer. { label, href } for a link
                 (href "{linkedin}" uses the LinkedIn address from data.js),
                 add open: "CF-001" to open that project's "Read the file" pop-up,
                 add external: true for a link that opens in a new tab.

   If you change a number in data.js, update the matching answer here.
   ========================================================================== */

window.ASK = {
  heading: "Ask Akshaya AI",
  lede: "Quick answers about my work, taken from this portfolio. Tap a question or type your own.",
  greeting: "Hi! Pick a question below or type your own, and I'll answer from what's on this site.",
  placeholder: "Ask about my work or tools",
  note: "Answers are written in advance from this site. Nothing you type is sent anywhere.",
  emptyHint: "Type a question, or tap one of the suggestions above.",
  fallback: "I don't have a ready answer for that, because I only answer from what's on this site. The quickest way to get a proper reply is to email me.",
  fallbackLink: "Email me",

  items: [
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
      keywords: ["contact", "email", "e mail", "mail", "reach you", "reach out", "get in touch", "hire", "hiring", "linkedin", "resume", "cv", "talk", "connect", "message", "phone", "call", "available", "open to", "opportunit", "join"],
      answer: "You can email me at {email} or find me on LinkedIn. I'm open to full-time roles and marketing projects in ORM, AEO, creators and social. My resume is available to download from this page.",
      links: [
        { label: "Go to Contact", href: "#contact" },
        { label: "LinkedIn", href: "{linkedin}", external: true }
      ]
    }
  ]
};
