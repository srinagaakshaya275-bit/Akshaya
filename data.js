/* ==========================================================================
   PORTFOLIO CONTENT · every word and number lives here
   --------------------------------------------------------------------------
   This one file feeds every section of the site. Edit it and the site updates.

   • Anything in [square brackets] is a placeholder. It shows in italics, and
     any record that still contains one is marked DRAFT on the site.
   • To link a skill to a project, add the skill's id to the project's
     `skills` list. To link a skill to a responsibility, add it to that
     responsibility's `skills`. The Capability Map is built only from these.
   • Screenshots: put images in an `assets/` folder and list them in a
     project's `visuals`. Use WebP or JPEG, about 1600px wide.
   ========================================================================== */

window.ARCHIVE = {
  meta: {
    name: "Akshaya Reddy",
    positioning: "Associate Marketing Manager at Masai",
    focus: "ORM, AEO, creator partnerships, social and on-ground marketing",
    intro: "",
    location: "Bengaluru, India",
    updated: "13 November 2026",
    email: "srinagaakshaya275@gmail.com",
    linkedin: "https://www.linkedin.com/in/akshayareddyp/",
    resume: "Akshaya_Resume.pdf",
    /* Contact: paste your Google Form link here (Google Forms > Send > link icon). While it is empty
       the "Fill the form" button stays hidden and only email shows. */
    googleForm: "",
    /* Contact form: messages are emailed to you through formsubmit.co. The first message sent triggers an activation email to this address: click the link in it once. */
    masaiBlog: "https://www.masaischool.com/blog/author/akshaya/",
    formEndpoint: "https://formsubmit.co/ajax/srinagaakshaya275@gmail.com"
  },

  /* Photo in the hero pill. Replace assets/portrait.jpg, or set src to "" to hide the photo. */
  portrait: { src: "assets/portrait.jpg", alt: "Akshaya Reddy" },

  /* Hero headline: white, with *words between stars* in blue. */
  hero: {
    lead: "Marketing that *shows up* in *metrics*, and in *AI answers*."
  },

  /* Follower growth, used by the hero card and the Impact charts. from/to are in thousands. */
  growth: [
    { name: "Instagram", from: 98, to: 166, a: "98K", b: "166K", organic: true },
    { name: "LinkedIn", from: 162, to: 214, a: "162K", b: "214K" }
  ],

  /* The stat strip under the hero. */
  highlights: [
    { value: "2.5M", label: "Monthly organic reach" },
    { value: "380K", label: "Audience managed" },
    { value: "3,600+", label: "Leads a month" }
  ],

  /* The scrolling band under the stat strip. */
  marquee: ["ORM", "AEO", "GEO", "SEO", "Influencer marketing", "UGC", "Performance marketing", "Social media", "Community management", "Content writing", "Campaign planning", "Brand marketing", "Lead generation", "BTL marketing", "Offline events", "Performance tracking"],

  /* Projects shown in the Impact section, in order (ids from `projects`). */
  impact: ["CF-001", "CF-006", "CF-010", "CF-002"],

  /* ---------------------------- ABOUT ---------------------------------- */
  about: {
    id: "PR-001",
    statement: [
      "I started in social media and kept chasing one question: when someone looks up a brand, what do they actually find?",
      "That took me into ORM, search visibility, and now AEO, where I shape what Google's AI Overviews and ChatGPT say about a brand. Today I run reputation, creators, social and on-ground campaigns at Masai, and I judge all of it by the numbers."
    ],
    cards: [
      { title: "ORM & AEO", text: "Fixing what people and AI find when they search you.", icon: "search" },
      { title: "Social Media", text: "Organic growth across Instagram, LinkedIn, YouTube, X, Reddit and Quora.", icon: "chat" },
      { title: "Performance & UGC", text: "Performance ads and performance marketing, with creators and UGC in the mix.", icon: "video" },
      { title: "Community Management", text: "Managing student communities.", icon: "people" },
      { title: "Offline & Events", text: "Hackathons, on-ground events and BTL marketing.", icon: "pin" }
    ],
    /* The "How I work" pipe. `inputs` are the four starting points in the funnel. */
    flow: {
      title: "One loop, every project.",
      text: "Every project runs through the same four steps, and what I measure goes straight back into the next one.",
      inputs: [
        { label: "Search", icon: "search" }, { label: "AI answers", icon: "chat" },
        { label: "Social", icon: "people" }, { label: "On-ground", icon: "pin" }
      ],
      loop: "Feedback loop",
      center: "Keep what works, cut what doesn't."
    },
    principles: [
      "Start with the audience and what they find when they search.",
      "Turn insights into content, creator briefs and campaigns.",
      "Ship fast, across online and on-ground.",
      "Track it with UTMs, keep what works, cut what doesn't."
    ],
    facts: [
      { k: "Based in", v: "Bengaluru" },
      { k: "Experience", v: "Around 3 years across full-time roles and internships" },
      { k: "Languages", v: "English, Hindi, Telugu" },
      { k: "Studied", v: "BBA Digital Marketing, Vellore Institute of Technology" }
    ]
  },

  /* ---------------------------- SKILLS ---------------------------------- */
  skillGroups: {
    search: "Reputation & search",
    creators: "Creators & community",
    content: "Content & social",
    campaigns: "Campaigns & offline",
    ops: "Analytics & operations"
  },
  skills: [
    { id: "orm", name: "ORM", group: "search" },
    { id: "aeo", name: "AEO / GEO", group: "search" },
    { id: "seo", name: "SEO & SERP visibility", group: "search" },
    { id: "crisis", name: "Crisis management", group: "search" },
    { id: "creator", name: "Creator partnerships", group: "creators" },
    { id: "ugc", name: "UGC", group: "creators" },
    { id: "community", name: "Community management", group: "creators" },
    { id: "social", name: "Social media strategy", group: "content" },
    { id: "content", name: "Content creation", group: "content" },
    { id: "video", name: "Video shooting & editing", group: "content" },
    { id: "copy", name: "Copywriting", group: "content" },
    { id: "calendar", name: "Content calendars", group: "content" },
    { id: "campaign", name: "Campaign planning & execution", group: "campaigns" },
    { id: "offline", name: "BTL, guerilla & events", group: "campaigns" },
    { id: "brand", name: "Brand marketing", group: "campaigns" },
    { id: "analytics", name: "Performance tracking & reporting", group: "ops" },
    { id: "process", name: "Process improvement", group: "ops" },
    { id: "leadgen", name: "Lead generation", group: "ops" }
  ],
  /* The Skills section cards. `search` shows a small search mock-up in the first card. */
  skillCards: [
    { title: "ORM & Search", sub: "What people and AI find when they look you up", icon: "search", search: true,
      items: ["ORM", "AEO / GEO", "SEO", "SERP & Search Visibility", "Keyword Research", "Crisis Management"] },
    { title: "Marketing", sub: "Campaigns, creators and growth", icon: "mega",
      items: ["Campaign Planning & Execution", "Brand Marketing", "Influencer Marketing", "Performance Marketing", "UGC", "Lead Generation", "Budget Planning"] },
    { title: "Content & Social", sub: "From idea to shoot to post", icon: "video",
      items: ["Social Media Strategy", "Content Writing", "Video Shooting & Editing", "Content Calendars", "Community Management"] },
    { title: "Offline & Events", sub: "Where the brand meets people in person", icon: "pin",
      items: ["Hackathons", "On-Ground Events", "BTL Marketing", "Guerilla Campaigns"] },
    { title: "Analytics & Ops", sub: "Measure it, then fix it", icon: "chart",
      items: ["Performance Tracking & Reporting", "UTM Tracking", "Marketing Automation", "Process Improvement", "Project Management"] }
  ],
  /* Tools: `brand` uses a logo from icons.js; `glyph` uses a generic icon (bolt, share, people, video, grid, chart, search). */
  tools: [
    { name: "Meta Business Suite", brand: "meta" }, { name: "Sprout Social", img: "logos/sprout.png" }, { name: "Agorapulse", img: "logos/agorapulse.png" }, { name: "Hootsuite", brand: "hootsuite" },
    { name: "Instagram", brand: "instagram" }, { name: "LinkedIn", brand: "linkedin" }, { name: "X (Twitter)", brand: "x" }, { name: "YouTube", brand: "youtube" }, { name: "Quora", brand: "quora" }, { name: "Reddit", brand: "reddit" },
    { name: "Semrush", brand: "semrush" }, { name: "Ahrefs", img: "logos/ahrefs.png" }, { name: "Ghost", brand: "ghost" }, { name: "Yoast SEO", brand: "yoast" }, { name: "WordPress", brand: "wordpress" },
    { name: "Google Analytics", brand: "googleanalytics" }, { name: "Google Search Console", brand: "googlesearchconsole" }, { name: "Google Tag Manager", brand: "googletagmanager" }, { name: "Metabase", brand: "metabase" }, { name: "Hotjar", brand: "hotjar" }, { name: "Mixpanel", brand: "mixpanel" },
    { name: "ChatGPT", brand: "openai" }, { name: "Claude", brand: "claude" }, { name: "Gemini", brand: "googlegemini" }, { name: "Perplexity", brand: "perplexity" },
    { name: "Canva", brand: "canva" }, { name: "Figma", brand: "figma" }, { name: "VN", img: "logos/vn.png" }, { name: "CapCut", img: "logos/capcut.png" }, { name: "Instagram Edits", img: "logos/edits.png" },
    { name: "Notion", brand: "notion" }, { name: "Jira", brand: "jira" }, { name: "Slack", brand: "slack" }, { name: "Google Sheets", brand: "googlesheets" }, { name: "Office 365", img: "logos/office365.png" },
    { name: "HubSpot", brand: "hubspot" }, { name: "Salesforce", brand: "salesforce" }, { name: "Zoho", brand: "zoho" }, { name: "Zendesk", brand: "zendesk" }, { name: "Mailchimp", brand: "mailchimp" }, { name: "CRM tools", glyph: "people" }
    /* Tools beyond your original list are added as common for this role: delete any you don't use.
       `mono` shows initials when no official logo is available in the open icon sets. Drop a real SVG path into icons.js and switch to `brand` to replace it. */
  ],

  /* The tool arc in Skills (wide screens). Names must match the `tools` list above. */
  toolGroups: [
    { name: "Social", tools: ["Meta Business Suite", "Sprout Social", "Agorapulse", "Hootsuite", "Instagram", "LinkedIn", "X (Twitter)", "YouTube", "Quora", "Reddit"] },
    { name: "Search & SEO", tools: ["Semrush", "Ahrefs", "Ghost", "Yoast SEO", "WordPress"] },
    { name: "Analytics", tools: ["Google Analytics", "Google Search Console", "Google Tag Manager", "Metabase", "Hotjar", "Mixpanel"] },
    { name: "AI", tools: ["ChatGPT", "Claude", "Gemini", "Perplexity"] },
    { name: "Content & design", tools: ["Canva", "Figma", "VN", "CapCut", "Instagram Edits"] },
    { name: "Work & docs", tools: ["Notion", "Jira", "Slack", "Google Sheets", "Office 365"] },
    { name: "CRM", tools: ["HubSpot", "Salesforce", "Zoho", "Zendesk", "Mailchimp", "CRM tools"] }
  ],

  /* Problems I get called in for. DRAFT wording: edit each line so it is true to your own work. */
  problems: {
    eyebrow: "Problems I get called in for",
    title: "If this sounds|familiar, let's talk.",
    items: [
      { problem: "Our brand doesn't show up when people ask AI tools.", icon: "search", sees: "Competitors get named in AI answers. You don't, or you're described wrongly.",
        check: ["Run the same 30 to 40 buyer questions across ChatGPT, Gemini, Perplexity and Claude, and log who is named, in what order, and from which sources.", "Trace each answer back to the pages it leans on. It is usually a handful of third-party pages plus thin owned ones."],
        plan: "Fix the sources the models actually read: rewrite the pages they cite, earn mentions on the third-party pages they trust, and publish answer-first content for the questions where you are missing.",
        proof: "You are named more often, earlier and accurately on the same question set, re-run every month." },
      { problem: "Good reviews exist, but search shows the bad ones.", icon: "chat", sees: "Page one of Google tells a different story from the one you want.",
        check: ["Map pages one and two for the brand and for brand-plus-modifier searches such as reviews, complaints and fees, and tag each result as owned, earned or hostile.", "Separate real product issues from old or unanswered complaints. The fix is different for each."],
        plan: "Solve the cause behind the complaints with the team first, answer properly on the platforms that rank, then publish and reinforce the pages that deserve to sit on page one.",
        proof: "The share of page one that is owned or positive goes up, and the damaging results slide to page two and stay there." },
      { problem: "We post a lot, but growth is flat.", icon: "chart", sees: "Plenty of output, little reach, and no clear winner.",
        check: ["Break the last quarter down by format, hook, topic and channel, and read saves, shares and follow-through, not only reach.", "Check that the audience being reached is the audience you actually want."],
        plan: "Cut to the two or three formats that earn attention, keep a weekly slot for testing new ideas, and give every post one job: reach, trust or conversion.",
        proof: "Fewer posts, a higher share of them clearing the benchmark, and growth that follows the plan." },
      { problem: "Creators got paid, but we can't tell what it did.", icon: "video", sees: "Views to report, but no bookings or sign-ups to point to.",
        check: ["Agree what success means in sign-ups or bookings before anyone is briefed.", "Check that every creator has a unique link or code, and that the landing page can attribute the visit."],
        plan: "Set tracking and the brief together: unique links, a live leaderboard, and a review after each batch so budget moves toward the creators who convert.",
        proof: "Every creator has a result next to their name, and the next batch is chosen from it." },
      { problem: "Events happen, but nothing carries on afterwards.", icon: "pin", sees: "A good turnout, then silence.",
        check: ["Look at the seven days before and after an event: who registered, who showed up, who got a follow-up.", "Find out how leads were captured on the day and where they went afterwards."],
        plan: "Build the follow-up before the event: capture at the door, tag by interest, and send a same-week message with one clear next step.",
        proof: "A share of attendees turn into conversations, and the next event is planned around who actually came." },
      { problem: "Everyone reports different numbers.", icon: "wrench", sees: "Three decks, three versions of the truth.",
        check: ["List every report in circulation and trace each metric back to its source and definition.", "Find where definitions differ: attribution window, what counts as a lead, date ranges."],
        plan: "Agree one definition per metric, one source of truth and one dashboard everyone opens, with a short weekly note on what moved and why.",
        proof: "One deck, one set of numbers, and meetings spent on decisions instead of reconciling." }
    ]
  },

  /* FAQ. In an answer, {ft} becomes the live full-time experience, e.g. "1.5 years". `open` shows a link that opens that case study; `href` links to a section. */
  faq: {
    eyebrow: "FAQ",
    title: "Questions",
    accent: "I get asked.",
    items: [
      { q: "What roles are you open to?", a: "I'm open to full-time marketing roles and to projects. My focus is ORM, AEO, creator partnerships and social, with on-ground campaigns when they fit. If you have a role or a brief in mind, the quickest route is the contact form below.", href: "#contact", link: "Get in touch" },
      { q: "Where are you based, and can you relocate?", a: "I'm based in Bengaluru, India. I'm open to relocating, and equally happy with a remote or hybrid setup, depending on what the role needs." },
      { q: "How much experience do you have?", a: "About {ft} full-time at Masai, where I moved from Marketing Operations Specialist to Associate Marketing Manager in April 2026. Before that, about 1.8 years of internships.", href: "#experience", link: "See experience" },
      { q: "What is AEO?", a: "AEO, or answer engine optimisation, is shaping what AI tools like Google's AI Overviews say about a brand, so the answers are accurate and positive. AI answers summarise what the web already says, so the work is changing the sources, such as creator videos, Reddit and Quora.", open: "CF-001", link: "Read the AI case study" },
      { q: "How do you measure creator campaigns?", a: "By what they drive: bookings and registrations, not just views. In the AI case study, 400+ creator videos went live and the program brought 1,000+ bookings and 100+ registrations, with sentiment tracked weekly and reported monthly.", open: "CF-001", link: "See the results" },
      { q: "Have you managed teams or agencies?", a: "Yes. I've managed a team and worked with agencies and vendors, including sourcing and negotiating with creators and channels, briefing creatives and reviewing scripts before they went live." }
    ]
  },

  /* ---------------------------- EXPERIENCE ------------------------------ */

  /* type: "full-time" | "internship". Listed oldest first; the site shows newest first. */
  roles: [
    {
      id: "XP-001", type: "internship", company: "Centre for Teaching & Learning", title: "Administrative & Social Media Intern",
      dates: "August 2023 – January 2024", startYear: 2023, endYear: 2024, place: "Amaravati, AP",
      summary: "Social media and orientation reporting.",
      responsibilities: [
        { text: "Created structured reports, agendas and presentations for orientation sessions to support organisational planning.", skills: [] },
        { text: "Managed internal and external communication, including social media updates and engagement initiatives.", skills: [] },
        { text: "Assisted with event coordination and documentation, ensuring streamlined information flow and accessibility.", skills: [] }
      ],
      achievements: [{ value: "20+", label: "Orientation sessions managed" }]
    },
    {
      id: "XP-002", type: "internship", company: "GrowUMedia", title: "Content Marketing Strategy Intern",
      dates: "February – June 2024", startYear: 2024, endYear: 2024, place: "Remote",
      summary: "Social pages and podcast marketing for 4 clients.",
      responsibilities: [
        { text: "Managed content calendars and social media platforms, curating engaging content tailored to diverse audiences.", skills: [] },
        { text: "Led podcast marketing efforts for multiple clients, aligning content with audience preferences and brand identity.", skills: [] },
        { text: "Researched industry trends and optimised content strategies for improved audience engagement.", skills: [] }
      ],
      achievements: [{ value: "4", label: "Podcast marketing clients" }, { value: "5+", label: "Social pages marketed end to end" }]
    },
    {
      id: "XP-003", type: "internship", company: "Trixal Media", title: "Social Media Marketing Intern",
      dates: "July – August 2024", startYear: 2024, endYear: 2024, place: "Remote",
      summary: "Social content and visual assets aligned to brand identity.",
      responsibilities: [
        { text: "Created and scheduled social media content, improving brand presence and audience engagement.", skills: [] },
        { text: "Managed paid advertising campaigns, increasing visibility and engagement through targeted marketing strategies.", skills: [] },
        { text: "Collaborated on sustainability-focused campaigns to align brand messaging with environmental initiatives.", skills: [] }
      ],
      achievements: [{ value: "+65%", label: "Engagement throughout socials" }]
    },
    {
      id: "XP-004", type: "internship", company: "Phantasm Solutions", title: "Digital Marketing Strategy Intern",
      dates: "September – December 2024", startYear: 2024, endYear: 2024, place: "Remote",
      summary: "Marketing and budget plans, SEO and backlinking for clients.",
      responsibilities: [
        { text: "Optimised SEO strategies, backlinking and content marketing to enhance digital presence and brand positioning.", skills: [] },
        { text: "Conducted competitor analysis and web performance tracking to refine digital marketing strategies.", skills: [] },
        { text: "Developed content calendars and marketing plans to drive engagement across social media and online platforms.", skills: [] }
      ],
      achievements: [{ value: "15+", label: "Branding strategies developed" }]
    },
    {
      id: "XP-005", type: "internship", company: "Runverve", title: "Social Media Marketing Intern",
      dates: "December 2024 – May 2025", startYear: 2024, endYear: 2025, place: "Remote",
      summary: "Multi-platform content and campaigns for launches and webinars.",
      responsibilities: [
        { text: "Developing and managing engaging content for athletes and the sports tech community across multiple platforms.", skills: [] },
        { text: "Tracking and analysing social media performance, optimising content for brand visibility and engagement.", skills: [] },
        { text: "Creating and executing multi-platform content strategies to enhance brand awareness and audience interaction.", skills: [] }
      ],
      achievements: [{ value: "10+", label: "IP's developed" }]
    },
    {
      id: "XP-006", type: "full-time", company: "Masai", title: "Marketing Operations Specialist",
      dates: "June 2025 – March 2026", startYear: 2025, endYear: 2026, place: "Bengaluru",
      summary: "ORM, influencer marketing, Instagram and LinkedIn, and lead generation.",
      responsibilities: [
        { text: "Owned ORM across platforms: improved online presence, resolved inbound escalations and managed crises.", skills: ["orm", "crisis"] },
        { text: "Ran influencer marketing end to end: scouted and negotiated with creators, researched, wrote content and built UGC and campaign creatives.", skills: ["creator", "ugc", "copy"] },
        { text: "Managed Instagram and LinkedIn, owned monthly content calendars and drove lead generation.", skills: ["social", "calendar", "leadgen"] }
      ],
      roleIds: [],
      achievements: [
        { value: "4,000+", label: "DMs handled" },
        { value: "100+", label: "Escalations resolved" },
        { value: "380K", label: "Followers managed" }
      ]
    },
    {
      id: "XP-007", type: "full-time", company: "Masai", title: "Associate Marketing Manager",
      dates: "April 2026 – Present", startYear: 2026, endYear: 2026, place: "Bengaluru",
      summary: "AEO, SERP visibility, organic leads, and BTL and on-ground events.",
      responsibilities: [
        { text: "Running integrated campaigns across digital, social and offline channels, coordinating content, design and growth.", skills: ["campaign"] },
        { text: "Leading organic brand visibility across search, answer engines, web pages, Quora and Reddit.", skills: ["aeo", "seo", "leadgen"] },
        { text: "Planning and running BTL activations, guerilla campaigns, hackathons and on-ground events end to end.", skills: ["offline"] }
      ],
      achievements: [
        { value: "30 days", label: "Neutral → positive AI sentiment" },
        { value: "2.5M", label: "Monthly organic reach" },
        { value: "3,600+", label: "Organic leads a month" },
        { value: "₹15L", label: "Budget managed in a month" }
      ]
    }
  ],

  /* ---------------------------- PROJECTS -------------------------------- */
  /* layout: "feature" (full-width) | "exhibit" (visual card) | "text" (text-led row)
     type:   one of the keys in projectTypes below
     roleIds: the role records this work belongs to (leave [] if unsure)       */
  projectTypes: {
    campaigns: "Campaigns",
    creators: "Creator partnerships",
    content: "Content & social",
    community: "ORM & community",
    events: "Events & offline"
  },
  /* Proof of work: on any project add  proof: [{ src: "proof/cf-001-a.png", alt: "what the image shows", caption: "optional line" }]  and put the files in a proof/ folder. */
  /* On a project, `next: ["..."]` fills "What I'd test next". */
  projects: [
    {
      id: "CF-001", layout: "feature", type: "campaigns", filedUnder: "Organic · ORM · AEO · Creators",
      headline: "AI answers moved from doubtful to positive across 7+ offerings.",
      baseline: "AI Overviews showed scam allegations and mixed verdicts.",
      efficiency: "[Cost per booking or per registration, if you can share it]",
      title: "Rewriting what AI says about a brand, organically", year: "2025–26", years: [2025, 2026],
      role: "Scouting, negotiation, script reviews and sentiment tracking", roleIds: ["XP-007"],
      skills: ["aeo", "orm", "creator", "seo", "analytics"],
      summary: "Creator-led YouTube changed the sources AI answers pull from.",
      challenge: "AI Overviews showed scam allegations before visitors reached the site.",
      objective: "Move AI answers from doubtful to positive.",
      strategy: "Change the sources AI answers use, not the answer itself.",
      execution: [
        "Monthly creator collaborations, ₹15L per month budget.",
        "Documentary-style briefs for Tier 2 and 3 audiences.",
        "Script reviews; titles and descriptions tuned to AI Overview queries.",
        "Weekly sentiment tracking, monthly reports."
      ],
      deliverables: ["400+ creator videos live", "Weekly sentiment tracker", "Monthly reports"],
      visuals: [], visualHints: ["Before: AI Overview screenshot, brand blurred", "After: AI Overview screenshot, brand blurred"], video: "",
      outcome: [
        { value: "400+", label: "Videos live" }, { value: "1,000+", label: "Bookings" },
        { value: "100+", label: "Registrations" }, { value: "7+", label: "AI verdicts turned positive" }
      ],
      /* One row per offering. Replace the [Before] / [After] rows and add context when you have it. */
      verdicts: [
        { q: "Offering 1", before: "Scam allegations", after: "Potentially worthwhile" },
        { q: "Offering 2", before: "Can be good", after: "Best course, job-ready curriculum" },
        { q: "Offering 3", before: "An existing option", after: "Good, intensive, industry-relevant career school" },
        { q: "Offering 4", before: "[Before]", after: "[After]" },
        { q: "Offering 5", before: "[Before]", after: "[After]" }
      ],
      sourcesNote: { tags: ["Reddit", "Quora"], text: "Reddit and Quora answers are cited by AI too." },
      learnings: []
    },
    {
      id: "CF-010", layout: "feature", type: "creators", filedUnder: "Influencer marketing",
      title: "Influencer Marketing", year: "", years: [],
      role: "[Your role]", roleIds: ["XP-006"],
      skills: ["creator", "ugc", "campaign"],
      summary: "[One line on your influencer marketing work. Content coming.]",
      challenge: "[The challenge]",
      objective: "[The objective]",
      strategy: "[Your strategy]",
      execution: ["[What you did]"],
      deliverables: ["[Deliverables]"],
      visuals: [], visualHints: [], video: "",
      outcome: [{ value: "[number]", label: "[Metric]" }],
      learnings: []
    },
    {
      id: "CF-002", layout: "exhibit", type: "content", filedUnder: "Content strategy · Social",
      headline: "Both accounts grew organically, zero ad spend.",
      baseline: "Started at 98K (Instagram) and 162K (LinkedIn).",
      efficiency: "[Cost per booking from social, if you can share it]",
      title: "Organic growth, zero ad spend", year: "2025–26", years: [2025, 2026], showGrowth: true,
      /* numbers on the Impact card; the full list opens in the file */
      cardStats: [{ value: "378K", label: "Best Instagram post reach" }, { value: "344K", label: "Best LinkedIn post reach" }, { value: "1,000", label: "Bookings from social" }],
      role: "Instagram & LinkedIn owner", roleIds: ["XP-006"],
      skills: ["social", "content", "calendar", "analytics"],
      summary: "Instagram and LinkedIn run on recurring, data-backed formats.",
      challenge: "[Where the accounts started and what was holding them back]",
      objective: "Grow organically; turn attention into bookings.",
      strategy: "Recurring formats, kept or cut by data.",
      execution: [
        "Series: Monday Motivation, Tech Tips Tuesday, AI News Flash, Masai Wrapped.",
        "Owned the monthly content calendar."
      ],
      deliverables: ["Monthly content calendars", "Recurring story and post formats"],
      visuals: [], visualHints: ["Best-performing post", "Profile growth screenshot"], video: "",
      outcome: [
        { value: "98K → 166K", label: "Instagram followers" }, { value: "162K → 214K", label: "LinkedIn followers" },
        { value: "378K", label: "Best Instagram post reach" }, { value: "344K", label: "Best LinkedIn post reach" },
        { value: "1,000", label: "Bookings from social" }
      ],
      learnings: ["[What you learned]"]
    },
    {
      id: "CF-003", layout: "exhibit", type: "campaigns", filedUnder: "Marketing campaign",
      title: "HIMSHIKHAR 2026", year: "2026", years: [2026],
      role: "Content & campaign lead", roleIds: [],
      skills: ["campaign", "content", "social"],
      summary: "Multi-channel launch for IIT Mandi's ₹1.5L residential program.",
      challenge: "[The challenge]",
      objective: "Launch across five channels.",
      strategy: "[Your strategy]",
      execution: ["YouTube, Telegram, WhatsApp, Instagram, LinkedIn."],
      deliverables: ["[Deliverables]"],
      visuals: [], visualHints: ["Campaign creative"], video: "",
      outcome: [{ value: "2.6K", label: "Visitors" }],
      learnings: ["[What you learned]"]
    },
    {
      id: "CF-004", layout: "text", type: "campaigns", filedUnder: "Growth campaign",
      title: "Masai Unlimited", year: "2025–26", years: [2025, 2026],
      role: "Campaign owner", roleIds: [],
      skills: ["campaign", "copy"],
      summary: "Telegram and WhatsApp channel campaign: sourcing, negotiation, copy, creatives.",
      challenge: "[The challenge]",
      objective: "[The objective]",
      strategy: "Telegram and WhatsApp channels as the main acquisition route.",
      execution: ["Sourced and negotiated with channels.", "Wrote copy; briefed creatives."],
      deliverables: ["[Deliverables]"],
      visuals: [], visualHints: [], video: "",
      outcome: [{ value: "1,606", label: "Paid in 2 months" }],
      learnings: ["[What you learned]"]
    },
    {
      id: "CF-006", layout: "feature", type: "creators", filedUnder: "Creator partnerships · Community",
      title: "Creator in Residence", year: "2025–26", years: [2025, 2026],
      role: "[Your role]", roleIds: [],
      skills: ["creator", "ugc", "community", "campaign"],
      summary: "60 student creators, two months: weekly themes, masterclasses, script reviews, live leaderboard.",
      challenge: "[What problem did the program solve?]",
      objective: "Drive bookings and registrations for IIT Mandi's AI & Data Science program.",
      strategy: "Structure (themes, briefs, reviews) plus motivation (leaderboard).",
      execution: [
        "60 student creators, two months.",
        "Weekly themes, masterclasses, script reviews.",
        "Live leaderboard."
      ],
      deliverables: ["[Number of creator posts]"],
      visuals: [], visualHints: ["Creator content collage", "Leaderboard screenshot"], video: "",
      outcome: [{ value: "900+", label: "Visitors" }, { value: "300+", label: "Bookings" }, { value: "150+", label: "Registrations" }],
      learnings: ["[What you learned]"]
    },
    {
      id: "CF-007", layout: "exhibit", type: "creators", filedUnder: "ORM · Paid · Creators",
      title: "Paid ORM", year: "2025–26", years: [2025, 2026],
      role: "Creator sourcing & tracking", roleIds: ["XP-006"],
      skills: ["orm", "creator", "brand", "analytics", "social"],
      summary: "Creator-led paid ORM on LinkedIn and X.",
      challenge: "[The challenge]",
      objective: "Rank the brand on LinkedIn and X.",
      strategy: "Creator-led paid awareness.",
      execution: ["Sourced creators for LinkedIn and X.", "Tracked results."],
      deliverables: ["[Deliverables]"],
      visuals: [], visualHints: [], video: "",
      outcome: [{ value: "810K", label: "Impressions" }],
      learnings: ["[What you learned]"]
    },
    {
      id: "CF-008", layout: "exhibit", type: "events", filedUnder: "Events · BTL",
      title: "[Hackathon or on-ground event]", year: "[year]", years: [],
      role: "[Your role]", roleIds: ["XP-007"],
      skills: ["offline"],
      summary: "[One line on the hackathon, guerilla campaign or BTL activation.]",
      challenge: "[The challenge]",
      objective: "[The objective]",
      strategy: "[Your strategy]",
      execution: ["[What you did]"],
      deliverables: ["[Deliverables]"],
      visuals: [], visualHints: ["Event photo", "Event photo"], video: "",
      outcome: [{ value: "[number]", label: "[Footfall / participants / registrations]" }],
      learnings: ["[What you learned]"]
    },
    {
      id: "CF-009", layout: "text", type: "community", filedUnder: "ORM · Community",
      title: "The DM & escalations desk", year: "2025–26", years: [2025, 2026],
      role: "ORM owner", roleIds: ["XP-006"],
      skills: ["orm", "crisis", "community", "process", "social"],
      summary: "Instagram and LinkedIn DM desk; recurring issues fixed at the root.",
      challenge: "[The challenge]",
      objective: "Resolve fast, stop repeats.",
      strategy: "Fix root causes, not single replies.",
      execution: ["Instagram and LinkedIn DM dashboard.", "Escalations and crisis responses."],
      deliverables: ["[Deliverables]"],
      visuals: [], visualHints: ["Dashboard screenshot (anonymised)"], video: "",
      outcome: [{ value: "4,000+", label: "DMs handled" }, { value: "100+", label: "Escalations resolved" }],
      learnings: ["[What you learned]"]
    }
  ],

  /* ---------------------------- EDUCATION ------------------------------- */
  education: [
    { id: "AR-001", years: "2022 – 2025", program: "BBA Digital Marketing", institution: "Vellore Institute of Technology", score: "CGPA 9.15" },
    { id: "AR-002", years: "2022", program: "Class XII", institution: "Sri Shirdi Sai Junior College, AP", score: "93.2%" },
    { id: "AR-003", years: "2020", program: "Class X", institution: "Sri Shirdi Sai Vidya Nikethan, AP", score: "97.33%" }
  ],
  coursework: [
    { group: "Digital marketing", items: ["Fundamentals of Digital Marketing", "Search Engine Optimisation", "Google Analytics", "Google Ads", "CRM", "Omni-channel Marketing", "Gen AI", "Content Writing"] },
    { group: "Social media marketing", items: ["Fundamentals of Social Media Marketing", "Social Media Marketing Specialization (Meta)", "Social Media Monitoring", "Content Creating using Canva"] }
  ]
};
