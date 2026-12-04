// Data for projects
const projects = [
    {
        title: "SMART Bin: Automated Waste-to-Biogas System",
        featured: true,
        badge: "Design Patent · Govt. of India",
        icon: "fas fa-recycle",
        description: "Built a touch-free, automatic waste bin for high-density apartments that converts daily household food waste into clean cooking biogas and organic fertilizer, complete with real-time sensor alerts.",
        metrics: ["~96% lower unit cost", "₹1.3L research grant", "Best Project (50+ teams)"],
        tech: ["IoT & Sensors", "Product Design", "Hardware-Software", "Sustainability"],
        demo: "project-2-detail.html",
        demoLabel: "Read Case Study",
        code: "https://drive.google.com/file/d/14XVF7WfSQRFp2z0evxc_bnwj5i4ick8H/view?usp=sharing",
        codeLabel: "Poster & Flowcharts"
    },
    {
        title: "SmartFlex Traffic: City-Wide Decongestion MVP",
        featured: false,
        badge: "Live MVP",
        icon: "fas fa-traffic-light",
        description: "Rethought urban navigation by balancing traffic across the entire road network instead of funneling every driver onto the same congested routes, using verified side-lane checks and rewards for flexible commuters.",
        metrics: ["Network-wide routing", "Verified safe side-lanes", "Commuter detour rewards"],
        tech: ["Product Strategy", "System Design", "Routing Logic", "Python"],
        demo: "project-detail.html",
        demoLabel: "Read Case Study",
        code: "https://linktr.ee/SmartFlex_Traffic",
        codeLabel: "Live MVP & Docs"
    },
    {
        title: "GovTech Workflow Automation MVP",
        featured: false,
        badge: "Workflow MVP",
        icon: "fas fa-diagram-project",
        description: "Eliminated application data loss during server outages in public-sector portals and turned repetitive approvals like transfers and loans into reusable, automated workflows.",
        metrics: ["Zero data loss on outages", "Build-once reusable flows", "Automated approvals"],
        tech: ["Workflow Automation", "Temporal", "n8n", "System Reliability"],
        demo: "project-4-detail.html",
        demoLabel: "Read Case Study",
        code: "",
        codeLabel: ""
    }
];

// Data for skills
const skills = [
    { name: "Product Strategy", level: "Expert", width: 90 },
    { name: "User Research", level: "Advanced", width: 85 },
    { name: "Data Analysis", level: "Advanced", width: 80 },
    { name: "Technical Leadership", level: "Proficient", width: 75 }
];

// Data for About Me aspect cards
const aboutAspects = [
    {
        id: "mba",
        title: "MBA & Strategy",
        badge: "BITSoM · MBA '28",
        icon: "fas fa-chess-knight",
        hook: "MBA in General Management at BITS Pilani School of Management.",
        description: "Pursuing my MBA in General Management at BITS Pilani School of Management (BITSoM, Class of 2028) to pair technical product execution with structured business strategy and consulting.",
        highlights: [
            "Chosen 1 of 12 (from 89 applicants) for the BITSoM Consulting Club",
            "Built 5 industry primers and the annual Consulting Casebook upskilling 400 peers",
            "National Finalist in the top 0.5% (4/784 teams) at XLRI Fulcrum",
            "Pursuing Six Sigma Green Belt for operational & process excellence"
        ],
        link: "",
        linkLabel: ""
    },
    {
        id: "work",
        title: "Work Experience",
        badge: "Reliance · Product Manager",
        icon: "fas fa-briefcase",
        hook: "Product Manager across ₹7,000+ Cr power projects & ₹500+ Cr payouts.",
        description: "Served as Product Manager at Reliance Industries, delivering Reliance's first digital landowner payment software from 0-to-1 and managing execution across 5 multi-crore power transmission projects.",
        highlights: [
            "Reduced landowner payout time by 97% and automated 20 unorganized workflows",
            "Digitized ₹500+ Cr in payments across 81 villages and 100+ active users",
            "Aligned 50+ stakeholders and shipped 25 modules across 50+ agile sprints",
            "Promoted to Product Manager with an A+ rating (2nd highest among 1,000+ GETs)"
        ],
        link: "experience.html",
        linkLabel: "View Work Experience"
    },
    {
        id: "engineering",
        title: "Engineering",
        badge: "BTech Electrical",
        icon: "fas fa-bolt",
        hook: "PDEU (8.5/10), Matel Motion EV R&D & IISc Summer School.",
        description: "Electrical Engineering graduate from PDEU Gandhinagar with hands-on work in EV powertrains, sensor analytics, and industrial data systems.",
        highlights: [
            "Graduated BTech in Electrical Engineering (8.5/10 CGPA) in 2024",
            "Data Science & R&D Intern at Matel Motion building Python EV sensor dashboards",
            "Winter Intern at ONGC analyzing well-logging data for ground teams",
            "Selected among 169 applicants nationwide for IISc Bangalore Electrical Summer School"
        ],
        link: "",
        linkLabel: ""
    },
    {
        id: "patents",
        title: "Patents & Invention",
        badge: "Design Patent",
        icon: "fas fa-award",
        hook: "Govt. of India Design Patent & ₹1.3L grant for SMART Bin.",
        description: "Led a 6-member interdisciplinary team from concept to functional prototype to create an automated household waste-to-biogas system.",
        highlights: [
            "Granted a Design Patent by the Government of India",
            "Reduced per-unit cost by ~96% (to ₹18,750/unit) for urban scalability",
            "Secured ₹1.3L research funding as Principal Investigator",
            "Won Best Research Project among 50+ competing teams"
        ],
        link: "project-2-detail.html",
        linkLabel: "Explore SMART Bin"
    },
    {
        id: "research",
        title: "Published AI & ML Research",
        badge: "5 Papers · AI / ML",
        icon: "fas fa-book-open",
        hook: "5 Springer & IEEE AI-ML papers with 99%+ EV battery accuracy.",
        description: "Authored 5 peer-reviewed AI and Machine Learning research papers applying ML models and federated learning to electric vehicle battery management.",
        highlights: [
            "Benchmarked 4 ML models across 95K+ datapoints achieving 99%+ SoC accuracy",
            "Built a privacy-first AI/federated learning pipeline across 21L+ datapoints from 10 EVs",
            "Designed a 3-module battery architecture enabling up to 3x faster EV charging",
            "Published in Springer LNNS, Springer SIST, and IEEE with 2,000+ readers"
        ],
        link: "research.html",
        linkLabel: "Explore Research"
    },
    {
        id: "college",
        title: "College Leadership",
        badge: "Anirveda · BAJA · IEEE",
        icon: "fas fa-users",
        hook: "Scaled PDEU's largest club 5x, BAJA-SAE & Curtin Dubai.",
        description: "Combined campus institution-building with national engineering competitions and international academic exposure during college.",
        highlights: [
            "President of Anirveda: scaled membership 5x and raised ₹1,30,000+ in sponsorships",
            "Head of Publications at IEEE PDEU, reaching 1,000+ readers and 2,500+ impressions",
            "Electrical & DAQ Member for Team eBAJA at national BAJA-SAE ATV competition",
            "Represented PDEU at Curtin University Dubai's International Exposure Program"
        ],
        link: "experience.html",
        linkLabel: "See College Journey"
    },
    {
        id: "geopolitics",
        title: "Geopolitics & Writing",
        badge: "Raisina Dialogue '26",
        icon: "fas fa-globe",
        hook: "215+ analyses, 200+ node platform & 1:1 with Australia's ex-PM.",
        description: "Independent analyst exploring the intersection of geopolitics, economics, defense, and technology through The Geopolitics Corner.",
        highlights: [
            "Selected for Raisina Dialogue '26, India's premier geopolitics conference",
            "Spoke 1:1 with Australia's former Prime Minister during the dialogue",
            "Published 215+ long-form analyses across 12+ years of study",
            "Built a 200+ node interactive network visualization platform for geopolitical stories"
        ],
        link: "blog.html",
        linkLabel: "Visit Geopolitics Corner"
    },
    {
        id: "builders",
        title: "Systems & MVPs",
        badge: "0-to-1 Builder",
        icon: "fas fa-cubes",
        hook: "Outage-proof GovTech flows & city-wide traffic relief.",
        description: "Beyond formal work, I build software prototypes that solve structural bottlenecks in public portals and urban mobility.",
        highlights: [
            "GovTech MVP: eliminated outage data loss using Temporal and n8n automation",
            "SmartFlex Traffic: designed network-wide routing & commuter incentive logic",
            "Hands-on with Python, workflow orchestration, UI wireframing, and product strategy"
        ],
        link: "projects.html",
        linkLabel: "View All Projects"
    }
];
