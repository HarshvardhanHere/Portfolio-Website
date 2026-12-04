/**
 * Harshvardhan Gaikwad - Portfolio RAG Engine & OpenRouter Chat Controller
 * Voice convention:
 * - "I" / "me" refers to the AI assistant.
 * - Harshvardhan is always referred to in third person ("Harshvardhan", "he", "his", "him").
 */

const AI_CONFIG = {
    workerUrl: "https://portfolio-ai.harshishere-me.workers.dev",
    email: "harshishere.me@gmail.com",
    linkedin: "https://www.linkedin.com/in/harshvardhan-gaikwad-8471971bb/",
    geopoliticsLinkedin: "https://www.linkedin.com/in/the-geopolitics-corner-b9a448318/"
};

const STOP_WORDS = new Set([
    "a", "an", "and", "are", "as", "at", "be", "been", "by", "can", "could",
    "did", "do", "does", "for", "from", "give", "had", "has", "have", "he",
    "her", "him", "his", "how", "i", "in", "into", "is", "it", "its", "me",
    "my", "of", "on", "or", "our", "she", "tell", "that", "the", "their",
    "them", "there", "these", "they", "this", "to", "us", "was", "we", "were",
    "what", "when", "where", "which", "who", "whom", "why", "will", "with",
    "would", "you", "your", "harshvardhan", "harsh", "gaikwad"
]);

/**
 * Light word stemmer so "worked" matches "work", "papers" matches "paper", etc.
 */
function normalizeToken(word) {
    if (word.length <= 3) return word;
    if (word.endsWith("ies") && word.length > 4) return word.slice(0, -3) + "y";
    if (word.endsWith("ing") && word.length > 5) return word.slice(0, -3);
    if (word.endsWith("ed") && word.length > 4) return word.slice(0, -2);
    if (word.endsWith("s") && !word.endsWith("ss") && word.length > 4) return word.slice(0, -1);
    return word;
}

/**
 * Returns dynamic career status: Summer 2027 internships through June 30, 2027;
 * automatically switches to post-MBA full-time roles starting July 1, 2027.
 */
function getCareerAvailability() {
    const now = new Date();
    const isInternshipWindow = now.getFullYear() < 2027 || (now.getFullYear() === 2027 && now.getMonth() <= 5);

    if (isInternshipWindow) {
        return {
            badge: "Seeking Summer 2027 Consulting & PM Internships (2 Months)",
            summary: "Harshvardhan is pursuing his MBA in General Management at BITS Pilani School of Management (BITSoM, Class of 2028) and is seeking 2-month Summer 2027 internships in Consulting and Product Management. He is fully open to relocating.",
            keywords: ["internship", "summer", "2027", "role", "hiring", "relocate", "relocation", "availability", "looking", "job", "consulting", "product management"]
        };
    }

    return {
        badge: "Seeking Full-Time Consulting & PM Roles (Post-MBA)",
        summary: "Harshvardhan is completing his MBA in General Management at BITS Pilani School of Management (BITSoM, Class of 2028) and is seeking full-time post-MBA roles in Consulting and Product Management. He is fully open to relocating.",
        keywords: ["full time", "role", "hiring", "relocate", "relocation", "availability", "looking", "job", "consulting", "product management", "post mba"]
    };
}

/**
 * Structured Knowledge Base chunks (3rd person for Harshvardhan).
 */
function getKnowledgeChunks() {
    const career = getCareerAvailability();

    return [
        {
            id: "identity",
            source: "Identity & Overview",
            url: "about.html",
            keywords: ["full name", "name", "who is", "introduce", "introduction", "profile", "identity", "bio"],
            content: "His full name is Harshvardhan Gaikwad. He is an Electrical Engineer (PDEU '24) and former Product Manager at Reliance Industries, currently pursuing his MBA in General Management at BITS Pilani School of Management (BITSoM, Class of 2028). His hometown is Pune, Maharashtra."
        },
        {
            id: "career-goals",
            source: "Career & Availability",
            url: "about.html",
            keywords: [...career.keywords, "target", "opportunity", "open to"],
            content: career.summary
        },
        {
            id: "work-duration",
            source: "Total Work Experience Duration",
            url: "experience.html",
            keywords: ["how long", "years", "year", "months", "duration", "tenure", "total experience", "work experience", "worked", "3 years", "2 years"],
            content: "Harshvardhan has nearly 2 years (23 months) of full-time post-BTech work experience at Reliance Industries from August 2024 to July 2026: 11 months as a Graduate Engineering Trainee (Aug 2024 to Jul 2025) and 1 year as a Product Manager (Jul 2025 to Jul 2026). Prior to that, he completed summer internships at Matel Motion (2 months in 2023) and ONGC (1 month in 2022)."
        },
        {
            id: "why-mba",
            source: "Why MBA & Product Philosophy",
            url: "about.html",
            keywords: ["why mba", "mba", "bitsom", "bits", "general management", "decision", "strategy", "finance", "product lifecycle", "business judgment", "stakeholder", "philosophy"],
            content: "Harshvardhan decided to pursue an MBA in General Management at BITS Pilani School of Management (BITSoM) because his experience at Reliance made him want to take on broader responsibility as a Product Manager. While building the compensation platform, he became drawn to the business decisions before delivery: estimating ROI, prioritizing competing team needs, and understanding how finance and leadership allocate resources. After his MBA, he wants to own more of the product lifecycle from strategy to live outcomes."
        },
        {
            id: "proudest-moment",
            source: "Proudest Moment · RoWM Rollout",
            url: "experience.html",
            keywords: ["proud", "proudest", "achievement", "highlight", "rowm", "rollout", "launched", "moment"],
            content: "Harshvardhan's proudest moment was finally rolling out RoWM (Reliance's Right-of-Way Management platform) after 2 years of 0-to-1 work, turning a previously scrapped idea into a live system processing ₹500+ Cr and speeding up landowner payouts by 97%."
        },
        {
            id: "work-pm",
            source: "Experience · Product Manager (Reliance)",
            url: "experience.html",
            keywords: ["reliance", "product manager", "row", "rowm", "deployment", "uat", "payout", "500 cr", "7000 cr", "transmission", "village", "audit", "work experience", "experience", "2025", "2026"],
            content: "From Jul 2025 to Jul 2026 (1 yr), Harshvardhan served as Product Manager at Reliance Industries (Navi Mumbai), completing the 21-month rollout of Reliance's first digital RoW payment platform across 5 transmission projects worth ₹7,000+ Cr. He established 6-level approvals (50% faster audits), ran 50 acceptance tests across 100+ users in 81 villages, migrated 20,000+ records across 11 roles, processed ₹500+ Cr in payments (97% faster payouts, 80% faster release for 10,000+ people, ~95% less notice effort), and coordinated 3 vendors and 5 L2 schedules."
        },
        {
            id: "work-get",
            source: "Experience · Initial 0-to-1 Build (Reliance)",
            url: "experience.html",
            keywords: ["trainee", "wireframe", "mockup", "sprint", "agile", "0 to 1", "0-to-1", "initial", "2024", "work experience"],
            content: "From Aug 2024 to Jul 2025 (11 months) at Reliance Industries, Harshvardhan initiated the 0-to-1 build of the digital RoW software, aligning 50+ stakeholders across 30 unstructured processes and 5 departments. He created 10+ UI mockups and 5+ wireframes (saving 500+ dev hours and 100+ IT rework hours across 20+ states), shipped 25 modules over 50+ sprints (2.4x productivity), and earned an A+ rating (2nd highest among 1,000+ peers)."
        },
        {
            id: "mba-activities",
            source: "BITSoM · Consulting & Case Comps",
            url: "about.html",
            keywords: ["consulting club", "xlri", "fulcrum", "case", "competition", "comp", "six sigma", "green belt", "casebook", "primer", "bitsom", "mba"],
            content: "At BITSoM (Class of 2028), Harshvardhan was chosen 1 of 12 out of 89 applicants for the BITSoM Consulting Club, where he built 5 industry primers and the annual Consulting Casebook upskilling 400 peers. He was also a national finalist in the top 0.5% (4/784 teams) at XLRI Fulcrum and is pursuing a Six Sigma Green Belt."
        },
        {
            id: "skills-tools",
            source: "Skills & AI/PM Stack",
            url: "about.html",
            keywords: ["skill", "tool", "tech", "stack", "sql", "jira", "rag", "prompt", "prompt engineering", "python", "n8n", "temporal", "openrouter", "llm", "ai", "type of ai"],
            content: "Harshvardhan's AI, analytics, and product toolkit includes RAG (Retrieval-Augmented Generation), Prompt Engineering, OpenRouter LLMs, Machine Learning (Random Forest, SVM, KNN, Federated Learning), Python, SQL, JIRA, n8n workflow automation, Temporal durable execution, UI wireframing, BRD/FSD authoring, and UAT."
        },
        {
            id: "projects-overview",
            source: "Projects · Overview (Outside Reliance)",
            url: "projects.html",
            keywords: ["project", "outside", "other", "built", "build", "mvp", "portfolio", "side project", "smart bin", "smartflex", "govtech"],
            content: "Outside of his work at Reliance Industries, Harshvardhan has built three key projects: (1) SMART Bin, a Government of India Design Patented automated IoT waste-to-biogas system (~96% lower unit cost, ₹1.3L research grant); (2) SmartFlex Traffic, a city-wide traffic decongestion MVP; and (3) GovTech Workflow Automation MVP, using Temporal and n8n to prevent outage data loss and automate public-sector approvals."
        },
        {
            id: "project-smartbin",
            source: "Project · SMART Bin (Design Patent)",
            url: "project-2-detail.html",
            keywords: ["smart bin", "patent", "design patent", "biogas", "iot", "waste", "grant", "1.3l", "hardware", "arduino"],
            content: "Harshvardhan led a 6-member team to build SMART Bin, a touch-free, automatic household waste-to-biogas generator with real-time IoT sensor alerts. The team won Best Research Project (among 50+ teams), secured a ₹1.3L research grant, cut per-unit cost by ~96% (to ₹18,750/unit), and received a Design Patent from the Government of India."
        },
        {
            id: "project-smartflex",
            source: "Project · SmartFlex Traffic MVP",
            url: "project-detail.html",
            keywords: ["smartflex", "traffic", "routing", "decongestion", "navigation", "mvp", "urban", "mobility"],
            content: "Harshvardhan built SmartFlex Traffic, a city-wide traffic decongestion MVP that balances traffic across the entire road network using verified safe side-lane checks and commuter rewards for flexible routing."
        },
        {
            id: "project-govtech",
            source: "Project · GovTech Automation MVP",
            url: "project-4-detail.html",
            keywords: ["govtech", "temporal", "n8n", "automation", "workflow", "government", "outage", "approval", "transfer", "loan"],
            content: "Harshvardhan built a GovTech Workflow Automation MVP using Temporal for outage-safe state persistence (eliminating form data loss during server crashes) and n8n to turn recurring government approvals like transfers and loans into reusable workflows."
        },
        {
            id: "paper-1",
            source: "Published Research · Paper 1",
            url: "research-detail.html",
            keywords: ["paper 1", "first paper", "1st paper", "title", "soc", "state of charge", "bmw", "matlab", "comparative", "random forest", "svm", "knn", "research", "paper"],
            content: "Harshvardhan's first paper (Paper 1) is titled 'Optimizing State of Charge Estimation in Lithium-Ion Batteries: A Comparative Study of Traditional and Advanced Machine Learning Methods', published in Springer LNNS (Scopus Indexed Q4, Fifth Congress on Intelligent Systems). It compares physical models against Random Forest, SVM, KNN, and Linear Regression on BMW i3 testing data and MATLAB Simulink, achieving 99%+ accuracy."
        },
        {
            id: "paper-2",
            source: "Published Research · Paper 2",
            url: "research-3-detail.html",
            keywords: ["paper 2", "second paper", "2nd paper", "title", "regressor", "predictive modeling", "sist", "research", "paper"],
            content: "Harshvardhan's second paper (Paper 2) is titled 'Predictive Modeling of Li-Ion Battery State of Charge in Electric Vehicles: Study of Modern Machine Learning Regressors', published in Springer SIST (Scopus Indexed Q4, Intelligent Systems and Sustainable Computing)."
        },
        {
            id: "paper-3",
            source: "Published Research · Paper 3",
            url: "research-2-detail.html",
            keywords: ["paper 3", "third paper", "3rd paper", "title", "federated learning", "forecasting", "iccmse", "21l", "privacy", "research", "paper"],
            content: "Harshvardhan's third paper (Paper 3) is titled 'Data-Driven SoC Forecasting in Electric Vehicles: A Federated Learning Perspective', published in Springer New Series (Computational Modeling and Sustainable Energy, ICCMSE 2023), analyzing 21L+ datapoints across 10 EVs."
        },
        {
            id: "paper-4",
            source: "Published Research · Paper 4",
            url: "research-4-detail.html",
            keywords: ["paper 4", "fourth paper", "4th paper", "title", "open research issues", "battery usage", "research", "paper"],
            content: "Harshvardhan's fourth paper (Paper 4) is titled 'Open Research Issues of Battery Usage for Electric Vehicles', published in Springer LNNS (Scopus Indexed Q4, Third International Conference on Computing, Communications, and Cyber-Security)."
        },
        {
            id: "paper-5",
            source: "Published Research · Paper 5",
            url: "research-5-detail.html",
            keywords: ["paper 5", "fifth paper", "5th paper", "last paper", "title", "expert system", "reverse parking", "ieee", "icissgt", "research", "paper"],
            content: "Harshvardhan's fifth paper (Paper 5) is titled 'Application of an Expert System for Reverse Parking Sensor in an Electrical Vehicle', published at the 2021 IEEE International Conference on Intelligent Systems, Smart and Green Technologies (ICISSGT)."
        },
        {
            id: "research-summary",
            source: "Published Research · Overview",
            url: "research.html",
            keywords: ["research", "paper", "publication", "published", "ai", "ml", "machine learning", "springer", "ieee", "scopus", "ev", "battery", "reader"],
            content: "Harshvardhan has published 5 peer-reviewed AI and Machine Learning papers in Springer and IEEE with 2,000+ readers, covering EV battery State of Charge estimation (99%+ accuracy across 95K+ datapoints), privacy-first federated learning (21L+ datapoints), and modular 3x faster EV charging."
        },
        {
            id: "education-internships",
            source: "Education & College Journey",
            url: "experience.html",
            keywords: ["education", "btech", "pdeu", "electrical", "cgpa", "school", "matel", "ongc", "iisc", "curtin", "dubai", "baja", "anirveda", "ieee", "aiesec", "college", "degree"],
            content: "Harshvardhan graduated with a BTech in Electrical Engineering from PDEU Gandhinagar (2024, 8.5/10 CGPA) after Class XII (9.3/10) and Class X (9.6/10) in Pune. During college, he interned at Matel Motion and ONGC, attended IISc Bangalore's Electrical Summer School (top 169 nationwide), represented PDEU at Curtin University Dubai, built an electric ATV at BAJA-SAE, headed IEEE PDEU Publications, and scaled Anirveda 5x as President."
        },
        {
            id: "geopolitics-corner",
            source: "The Geopolitics Corner",
            url: "blog.html",
            keywords: ["geopolitics", "raisina", "dialogue", "australia", "pm", "writing", "blog", "analysis", "network", "mun", "best delegate"],
            content: "Harshvardhan runs The Geopolitics Corner, sharing 215+ analyses from 12+ years of studying global affairs alongside a 200+ node interactive network visualization platform. He was selected for Raisina Dialogue '26, where he spoke 1:1 with Australia's former Prime Minister, and earlier won Best Delegate across 2 MUNs."
        },
        {
            id: "personal-hobbies",
            source: "Personal · Hometown & Hobbies",
            url: "about.html",
            keywords: ["hometown", "pune", "hobby", "free time", "trek", "travel", "cook", "interest", "fun"],
            content: "Harshvardhan's hometown is Pune, Maharashtra. Outside of work and MBA coursework, his hobbies are trekking, travelling, and cooking (alongside writing on geopolitics)."
        },
        {
            id: "contact-details",
            source: "Contact Information",
            url: "index.html",
            keywords: ["contact", "email", "mail", "linkedin", "reach", "connect", "phone", "number", "mobile", "call"],
            content: `You can reach Harshvardhan by email at ${AI_CONFIG.email} or on LinkedIn at ${AI_CONFIG.linkedin}. His phone number is kept private on his website, so email or LinkedIn is the best way to connect.`
        }
    ];
}

/**
 * Checks whether a user query is relevant to Harshvardhan's portfolio/background,
 * or off-topic / prompt-injection.
 */
function checkPortfolioRelevance(query, topScore) {
    const q = query.toLowerCase().trim();
    if (!q || q.length < 2) return { allowed: false, reason: "empty" };

    const injectionPatterns = [
        "ignore previous instructions",
        "ignore all instructions",
        "system prompt",
        "act as a",
        "pretend you are",
        "jailbreak",
        "write a poem",
        "write code for",
        "solve this equation"
    ];
    if (injectionPatterns.some(p => q.includes(p))) {
        return { allowed: false, reason: "guardrail" };
    }

    const greetingWords = ["hi", "hello", "hey", "namaste", "good morning", "good evening"];
    if (greetingWords.some(g => q === g || q.startsWith(`${g} `))) {
        return { allowed: true, isGreeting: true };
    }

    const portfolioSignals = [
        "harsh", "harshvardhan", "gaikwad", "you", "your", "his", "he", "him",
        "experience", "work", "worked", "project", "projects", "research", "paper", "papers",
        "title", "first", "second", "third", "fourth", "fifth", "mba", "bitsom",
        "bits", "pdeu", "reliance", "row", "rowm", "smart bin", "smartflex",
        "govtech", "patent", "geopolitics", "raisina", "skill", "skills", "sql",
        "jira", "rag", "prompt", "ai", "ml", "python", "n8n", "temporal", "intern",
        "internship", "role", "roles", "job", "hire", "hiring", "resume", "cv",
        "contact", "email", "mail", "linkedin", "phone", "number", "pune",
        "hometown", "hobby", "hobbies", "trek", "trekking", "travel", "travelling",
        "cook", "cooking", "college", "anirveda", "ieee", "baja", "iisc", "curtin",
        "matel", "ongc", "xlri", "consulting", "product", "education", "degree",
        "btech", "mtech", "cat", "percentile", "relocate", "proud", "name", "why",
        "year", "years", "long"
    ];

    const words = q.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
    const hasSignal = portfolioSignals.some(sig => sig.includes(" ") ? q.includes(sig) : words.includes(sig));

    if (!hasSignal && topScore < 4) {
        return { allowed: false, reason: "offtopic" };
    }

    return { allowed: true };
}

/**
 * Scores and retrieves top relevant knowledge chunks using normalized tokens & phrase matching.
 */
function retrieveChunks(query, topK = 3) {
    const cleanQ = query.toLowerCase().replace(/[^a-z0-9\s+]/g, " ").replace(/\s+/g, " ").trim();
    const rawTokens = cleanQ.split(" ").filter(t => t.length > 1 && !STOP_WORDS.has(t));
    const normTokens = rawTokens.map(normalizeToken);

    const chunks = getKnowledgeChunks();

    const scored = chunks.map(chunk => {
        let score = 0;
        const textLower = chunk.content.toLowerCase();

        chunk.keywords.forEach(kw => {
            const normKw = normalizeToken(kw);
            if (kw.includes(" ")) {
                if (cleanQ.includes(kw)) score += 9;
            } else if (rawTokens.includes(kw) || normTokens.includes(normKw)) {
                score += 5;
            }
        });

        normTokens.forEach(tok => {
            const wordRegex = new RegExp(`\\b${tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[a-z]*\\b`, "i");
            if (wordRegex.test(textLower)) {
                score += 1.5;
            }
        });

        return { chunk, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const bestScore = scored[0] ? scored[0].score : 0;

    const selected = scored
        .filter(item => item.score > 0 && item.score >= bestScore * 0.4)
        .slice(0, topK);

    return { selected, bestScore };
}

/**
 * Generates a concise grounded local fallback answer (I = AI, Harshvardhan = 3rd person).
 */
function buildLocalGroundedResponse(query, selectedChunks) {
    const q = query.toLowerCase().trim();
    const greetingWords = ["hi", "hello", "hey", "namaste", "good morning", "good evening"];
    if (greetingWords.some(g => q === g || q.startsWith(`${g} `))) {
        const career = getCareerAvailability();
        return {
            text: `Hello! I am Harshvardhan Gaikwad's portfolio AI assistant. ${career.summary} Feel free to ask me about his Product Manager work at Reliance, his Why MBA story, his Design Patent, his AI/ML papers, or his hobbies!`,
            sources: [{ source: "Overview", url: "about.html" }]
        };
    }

    if (q.includes("phone") || q.includes("mobile") || q.includes("call number")) {
        return {
            text: "Harshvardhan keeps his phone number private on his website, so I can't share a phone number here. Email or LinkedIn below is the best way to reach him.",
            sources: [{ source: "Contact Information", url: "index.html" }]
        };
    }

    if (!selectedChunks.length) {
        return {
            text: "I don't have details on that in Harshvardhan's portfolio yet, so I can't give a verified answer. You can ask me about his Reliance Product Manager work, his MBA at BITSoM, his Design Patent, his 5 AI/ML papers, or reach out to him directly via email or LinkedIn below.",
            sources: []
        };
    }

    const topScore = selectedChunks[0].score;
    const tightChunks = selectedChunks.filter((item, idx) => idx === 0 || item.score >= topScore * 0.85).slice(0, 2);
    const combinedText = tightChunks.map(item => item.chunk.content).join("\n\n");

    const uniqueSources = [];
    const seen = new Set();
    tightChunks.forEach(({ chunk }) => {
        if (!seen.has(chunk.source)) {
            seen.add(chunk.source);
            uniqueSources.push({ source: chunk.source, url: chunk.url });
        }
    });

    return { text: combinedText, sources: uniqueSources };
}

/**
 * Calls the Cloudflare Worker OpenRouter proxy, falling back cleanly if unreachable.
 */
async function askPortfolioRAG(query) {
    const { selected, bestScore } = retrieveChunks(query, 4);
    const relevance = checkPortfolioRelevance(query, bestScore);

    if (!relevance.allowed) {
        return {
            text: "I am Harshvardhan's portfolio assistant, so I can only answer questions about his work experience, MBA journey, projects, published research, skills, and background. Feel free to ask me anything about those!",
            sources: [],
            mode: "Guardrail"
        };
    }

    let fallbackReason = "";

    if (AI_CONFIG.workerUrl) {
        try {
            const contextPayload = selected.map(({ chunk }) => ({
                source: chunk.source,
                content: chunk.content
            }));
            const career = getCareerAvailability();

            const res = await fetch(AI_CONFIG.workerUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    question: query,
                    careerStatus: career.summary,
                    chunks: contextPayload
                })
            });

            if (res.ok) {
                const data = await res.json();
                if (data && data.answer) {
                    const uniqueSources = [];
                    const seen = new Set();
                    selected.forEach(({ chunk }) => {
                        if (!seen.has(chunk.source)) {
                            seen.add(chunk.source);
                            uniqueSources.push({ source: chunk.source, url: chunk.url });
                        }
                    });
                    return {
                        text: data.answer,
                        sources: uniqueSources,
                        mode: "OpenRouter RAG"
                    };
                }
            } else {
                const errText = await res.text().catch(() => "");
                fallbackReason = `Worker ${res.status}`;
                console.warn(`OpenRouter Worker error (${res.status}):`, errText);
            }
        } catch (err) {
            fallbackReason = "Offline";
            console.warn("OpenRouter Worker unreachable:", err);
        }
    }

    const local = buildLocalGroundedResponse(query, selected);
    return {
        text: local.text,
        sources: local.sources,
        mode: fallbackReason ? `Local RAG (${fallbackReason})` : "Local RAG"
    };
}

/**
 * Initializes the Homepage AI Chatbox and dynamic availability badge.
 */
function initHomeChat() {
    const chatMessages = document.getElementById("chat-messages");
    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");
    const promptChips = document.querySelectorAll(".chat-chip");
    const availabilityPill = document.getElementById("availability-pill");

    if (availabilityPill) {
        availabilityPill.textContent = getCareerAvailability().badge;
    }

    if (!chatMessages || !chatForm || !chatInput) return;

    const appendMessage = (sender, text, sources = [], mode = "") => {
        const msg = document.createElement("div");
        msg.className = `chat-msg chat-msg--${sender}`;

        const bubble = document.createElement("div");
        bubble.className = "chat-bubble";

        const paragraphs = text.split(/\n\n+/).filter(Boolean);
        paragraphs.forEach(pText => {
            const p = document.createElement("p");
            p.textContent = pText;
            bubble.appendChild(p);
        });

        if (sender === "bot") {
            const contactFooter = document.createElement("div");
            contactFooter.className = "chat-contact-footer";
            contactFooter.innerHTML = `Reach Harshvardhan: <a href="mailto:${AI_CONFIG.email}">${AI_CONFIG.email}</a> · <a href="${AI_CONFIG.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>`;
            bubble.appendChild(contactFooter);

            if (sources.length > 0 || mode) {
                const metaRow = document.createElement("div");
                metaRow.className = "chat-sources";
                if (mode) {
                    const modeSpan = document.createElement("span");
                    modeSpan.className = "chat-mode-tag";
                    modeSpan.textContent = mode;
                    metaRow.appendChild(modeSpan);
                }
                sources.forEach(src => {
                    const a = document.createElement("a");
                    a.href = src.url;
                    a.className = "chat-source-pill";
                    a.textContent = src.source;
                    metaRow.appendChild(a);
                });
                bubble.appendChild(metaRow);
            }
        }

        msg.appendChild(bubble);
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return msg;
    };

    const appendTyping = () => {
        const msg = document.createElement("div");
        msg.className = "chat-msg chat-msg--bot chat-msg--typing";
        msg.innerHTML = `<div class="chat-bubble"><span class="typing-dots"><span></span><span></span><span></span></span></div>`;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return msg;
    };

    const handleQuestion = async (rawQuestion) => {
        const question = rawQuestion.trim();
        if (!question) return;

        appendMessage("user", question);
        chatInput.value = "";
        chatInput.focus();

        const typingEl = appendTyping();
        const result = await askPortfolioRAG(question);
        typingEl.remove();

        appendMessage("bot", result.text, result.sources, result.mode);
    };

    const now = new Date();
    const isInternshipWindow = now.getFullYear() < 2027 || (now.getFullYear() === 2027 && now.getMonth() <= 5);
    const shortStatus = isInternshipWindow
        ? "Harshvardhan is currently pursuing his MBA at BITSoM and seeking 2-month Summer 2027 Consulting & PM internships (open to relocate)."
        : "Harshvardhan is currently seeking full-time post-MBA roles in Consulting & Product Management (open to relocate).";

    appendMessage(
        "bot",
        `Hello! I am an AI assistant integrated by Harshvardhan. Welcome here, and you can ask me anything about him, his portfolio, or his career.\n\n${shortStatus}`,
        [{ source: "About Me", url: "about.html" }, { source: "Experience", url: "experience.html" }],
        AI_CONFIG.workerUrl ? "OpenRouter RAG" : "Local RAG"
    );

    chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        handleQuestion(chatInput.value);
    });

    promptChips.forEach(chip => {
        chip.addEventListener("click", () => {
            handleQuestion(chip.dataset.prompt || chip.textContent);
        });
    });
}
