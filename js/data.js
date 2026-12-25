/* ==========================================================================
   ✿ ALL OF YOUR PORTFOLIO CONTENT LIVES HERE ✿
   To add something new, copy an existing entry, paste it, and edit it.
   Nothing else needs to change — the page builds itself from this file.
   See README.md for a 2-minute guide.
   ========================================================================== */

window.PORTFOLIO = {

  /* ---------- About you ---------- */
  profile: {
    name: "Safia Bokreta",
    firstName: "Safia",
    lastName: "Bokreta",
    roles: [
      "AI Engineer",
      "Machine Learning Explorer",
      "RAG & LLM Builder",
      "Full-Stack Developer"
    ],
    school: "ENSIA · Algiers, Algeria",
    tagline:
      "AI engineering student who loves turning messy data and big ideas into things that actually work.",
    about: [
      "I'm an Artificial Intelligence Engineering student at ENSIA, with hands-on experience in machine learning, deep learning, NLP, reinforcement learning and AI application development.",
      "I like projects that sit between research and real products: RAG systems, learning platforms, classification pipelines. I'm looking for AI/ML internships or junior roles where I can build for real users and keep growing."
    ],
    status: "Open to internships & collaborations",
    email: "safiabokreta@gmail.com",
    phone: "+213 660 133 604",
    location: "Aïn Defla, Algeria",
    cv: "assets/Safia_Bokreta_CV.pdf",   // drop your CV pdf here (optional)
    avatar: "assets/maomao.jpg",             // your profile picture: put the file in assets/ with this name (or change the path)
    socials: [
      { label: "GitHub",   url: "https://github.com/bokretasafia" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/safia-bokreta-1456672b6/" }
    ],
    studyStart: 2022,
    graduation: 2027
  },

  /* ---------- Skills (grouped) ---------- */
  skills: [
    { group: "AI & Machine Learning", kana: "AI",
      items: ["Machine Learning", "Deep Learning", "NLP", "LLMs", "RAG", "Reinforcement Learning", "Computer Vision", "Model Evaluation"] },
    { group: "Programming", kana: "{ }",
      items: ["Python", "C++", "Java", "JavaScript", "PHP"] },
    { group: "Data", kana: "∑",
      items: ["Pandas", "NumPy", "MySQL", "Big Data Analysis", "Data Visualization", "Jupyter"] },
    { group: "Web & Software", kana: "</>",
      items: ["React", "Django", "Flask", "HTML/CSS", "Git", "Docker"] },
    { group: "Frameworks", kana: "∂",
      items: ["PyTorch", "TensorFlow", "Qdrant", "Scikit-learn"] }
  ],

  languages: [
    { name: "Arabic",  level: "Native" },
    { name: "English", level: "" },
    { name: "French",  level: "A2" }
  ],

  /* ---------- Projects ----------
     tags       : shown as little chips
     category   : used by the filter buttons (use any words you like)
     featured   : true = big card at the top (use for ONE project)
     image      : optional, e.g. "assets/projects/rag.jpg"
     links      : any of live / repo / paper / demo / video (all optional)
  */
  projects: [
    {
      title: "CodeMaster — Intelligent Learning Assistant",
      year: "2026",
      featured: true,
      category: ["AI", "Web"],
      summary:
        "A full-stack programming learning platform that adapts to each learner's level: six language tracks, nine exercise types, real server-side test execution, an AI tutor, a debugger, live pair programming and timed interview practice.",
      highlights: [
        "6 language tracks × 9 chapters, with placement quiz and Elo-style ability score",
        "Gemini-powered lectures, tutor and code review, with offline fallbacks for every AI call",
        "Sandboxed runner for Python, JS, Java, C++ and PHP with hidden test cases",
        "Real-time pair programming over WebSockets (Django Channels)",
        "JWT auth, XP, streaks, 15 badges, certificates, mentor dashboard"
      ],
      stats: [
        { value: 6, label: "languages" },
        { value: 9, label: "exercise types" },
        { value: 48, label: "backend tests" },
        { value: 15, label: "badges" }
      ],
      tags: ["React 19", "Django 5", "DRF", "Channels", "PostgreSQL", "Gemini API", "Docker"],
      team: "With Chahinez Khaled & Meriem Djidjeli · Supervisor: Mohamed Hadj Ameur",
      links: {
        live: "https://code-master-blond.vercel.app",
        repo: "https://github.com/bokretasafia/CodeMaster",
        api:  "https://codemaster-api-ovlw.onrender.com/api/health/"
      },
      note: "Free-tier hosting: the first load can take 30–60 seconds to wake up."
    },
    {
      title: "Islamic Studies RAG Platform",
      year: "2025",
      category: ["AI", "NLP"],
      summary:
        "Provenance-first RAG platform for scholarly search and question answering over Islamic texts, with multilingual embeddings, reranking, bilingual translation and terminology disambiguation in a researcher-focused interface.",
      tags: ["Python", "PyTorch", "Qdrant", "LLMs", "RAG", "NLP"],
      links: {}
    },
    {
      title: "Malware Detection & Analysis",
      year: "2025",
      category: ["AI", "Security", "Data"],
      summary:
        "Malware classification pipeline built from a 200 GB JSON dataset of sandbox reports: balanced sampling (10,000 training / 4,000 test), behavioural, memory, signature and file-level feature engineering, EDA and a comparison of several ML models.",
      tags: ["Python", "Machine Learning", "Feature Engineering", "XGBoost", "Random Forest"],
      links: {}
    },
    {
      title: "EEG Sleep Stage Classification",
      year: "2025",
      category: ["AI", "Data"],
      summary:
        "Comparative study of five-class sleep staging from EEG signals using RNN/LSTM, CNN, ensembles, MiniRocket and gradient boosting, with feature selection, dimensionality reduction and evaluation on an unseen instructor test set.",
      tags: ["Python", "Deep Learning", "Time Series", "LSTM", "CNN"],
      links: {}
    },
    {
      title: "Encrypted Chat Application",
      year: "2024",
      category: ["Web", "Security"],
      summary:
        "Secure messaging app with password-protected chatrooms, user authentication and end-to-end encrypted communication, on a client–server architecture built for many users and rooms.",
      tags: ["Python", "JavaScript", "Docker"],
      links: {}
    },
    {
      title: "Zefeffete — Wedding Organizer App",
      year: "2024",
      category: ["Mobile"],
      summary:
        "Mobile wedding-planning app for Algerian couples: venue search filtered by wilaya, city, price and capacity, guest list management, vendor directory and budget tracking.",
      tags: ["Mobile", "Full Stack"],
      links: {}
    },
    {
      title: "Mellow — Mental Well-being Platform",
      year: "2024",
      category: ["Web"],
      summary:
        "Web platform that connects people seeking therapy with therapists, with a community space and psychology-related learning resources.",
      tags: ["PHP", "HTML/CSS", "Web"],
      links: {}
    },
    {
      title: "Optimization of Crop Distribution in Algeria",
      year: "",
      category: ["AI"],
      summary: "AI project on optimizing how crops are distributed across Algeria.",
      tags: ["AI", "Optimization"],
      links: {}
    },
    {
      title: "Restaurant Chain Management System",
      year: "",
      category: ["Web"],
      summary: "Management system for a restaurant chain.",
      tags: ["Software"],
      links: {}
    }

    /* ---- copy this block to add a project ----
    ,{
      title: "My New Project",
      year: "2027",
      category: ["AI"],
      summary: "One or two sentences about what it does and why it's cool.",
      tags: ["Python", "PyTorch"],
      image: "assets/projects/my-new-project.jpg",
      links: { repo: "https://github.com/...", live: "https://..." }
    }
    -------------------------------------------- */
  ],

  /* ---------- Research ----------
     Leave empty and the section stays hidden. Add yours when ready:
     { title, authors, venue, year, abstract, tags, links: { paper, repo, poster } }
  */
  research: [
    {
      title: "Algerian Darija Tool Calling: a BFCL Robustness Study",
      authors: "Safia Bokreta & co-author",            // ← edit: put the real author list
      venue: "Paper draft for VarDial 2027 · workshop-level study",
      year: "2026",
      abstract:
        "How do LLM tool-calling agents cope with Algerian Darija, Arabizi and French–Darija code-switching? Using the 1,000-item single-turn BFCL v4 AST benchmark and its official checker, the study compares five conditions that share every base item (English, MSA, Darija in Arabic script, the same Darija in Latin script, and French–Darija), and tests whether normalizing the request before calling recovers accuracy. Fully scripted and preregistered: paired bootstrap, exact McNemar tests with Holm correction, and a two-reviewer human audit.",
      tags: ["NLP", "LLM Agents", "Tool Calling", "Darija", "Evaluation", "Statistics"],
      links: {}   // the repository is private; add paper / repo links here when they can be public
    }
  ],

  /* ---------- Experience (newest first) ---------- */
  experience: [
    {
      date: "Jul – Aug 2026",
      org: "Temacina.com",
      type: "Online Internship",
      role: "Chef Squad AI — Agentic AI & Chatbot",
      text: "One-month online internship leading the AI squad of the Agentic AI & Chatbot project team. Missions completed with good results and objectives achieved.",
      cert: "temacina-internship"
    },
    {
      date: "13 – 19 Jul 2026",
      org: "Temacina.com",
      type: "Hackathon",
      role: "Chef Squad AI — Agentic AI & Chatbot",
      text: "Seven-day online hackathon, leading the AI squad of the Agentic AI & Chatbot project team.",
      cert: "temacina-hackathon"
    },
    {
      date: "Sep 2025",
      org: "Sonatrach",
      type: "Internship",
      role: "AI Engineering Intern",
      text: "Assisted with data preprocessing and model testing for predictive maintenance systems; applied ML to industrial infrastructure.",
      cert: "sonatrach-internship"
    },
    {
      date: "Feb 2025",
      org: "ESI · DATAHACK 3",
      type: "Competition",
      role: "Participant",
      text: "Took part in the DATAHACK 3 data hackathon, working on data-driven challenges with teams from across Algeria.",
      cert: "datahack-3"
    },
    {
      date: "2024",
      org: "AI for Africa · AgriTech",
      type: "Volunteer",
      role: "Event Organizer",
      text: "Helped organize technology events (AI for Africa and an agriculture-tech event): logistics, speakers and participant engagement."
    },
    {
      date: "Dec 2023",
      org: "AIFA'23",
      type: "Volunteer",
      role: "Conference Volunteer",
      text: "Volunteered at the AI for Africa international conference and received a Certificate of Appreciation.",
      cert: "aifa-volunteer"
    }
  ],

  /* ---------- Certificates ----------
     id    : unique, used by experience entries above
     image : file inside assets/certs/
  */
  certificates: [
    { id: "temacina-internship", title: "Online Internship — Agentic AI & Chatbot", issuer: "Temacina.com", date: "Jul – Aug 2026", image: "assets/certs/temacina-internship.jpg" },
    { id: "temacina-hackathon",  title: "Hackathon Participation — Agentic AI & Chatbot", issuer: "Temacina.com", date: "Jul 2026", image: "assets/certs/temacina-hackathon.jpg" },
    { id: "sonatrach-internship", title: "AI Engineering Internship", issuer: "Sonatrach", date: "Sep 2025", image: "assets/certs/sonatrach-internship.jpg" },
    { id: "datahack-3", title: "DATAHACK 3 — Participation", issuer: "CSE · ESI · LMCS", date: "14 Feb 2025", image: "assets/certs/datahack-3.jpg" },
    { id: "million-prompters", title: "One Million Prompters — Completion", issuer: "Dubai Future Foundation", date: "Prompt engineering", image: "assets/certs/million-prompters.jpg" },
    { id: "bitcamp-arduino", title: "BitCamp 2024 — Arduino Workshop", issuer: "ENSIA Tech Community", date: "2024", image: "assets/certs/bitcamp-arduino.jpg" },
    { id: "data-science", title: "Data Science using Python (4 weeks)", issuer: "Limitless Learning", date: "Feb 2024", image: "assets/certs/data-science.jpg" },
    { id: "aifa-volunteer", title: "Certificate of Appreciation — Volunteer", issuer: "AI for Africa (AIFA'23)", date: "6 Dec 2023", image: "assets/certs/aifa-volunteer.jpg" }
  ],

  /* ---------- Education ---------- */
  education: {
    degree: "Engineering Degree in Artificial Intelligence Engineering",
    school: "ENSIA — National Higher School of Artificial Intelligence",
    years: "2022 — 2027",
    text: "Machine learning, deep learning, reinforcement learning, computer vision, NLP, big data, statistics and software engineering. Expected graduation: 2027.",
    tags: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Big Data", "Software Engineering"]
  }
};
