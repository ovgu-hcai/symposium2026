import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight, CalendarDays, ChevronDown, Clock3, ExternalLink, Globe,
  Linkedin, Mail, MapPin, Menu, Sparkles, Twitter, UserRound, X
} from "lucide-react";
import "./styles.css";

const speakers = [
  {
    "id": 4,
    "name": "Dr. Fabio Cavaliere",
    "role": "Senior Researcher · Achucarro Basque Center for Neuroscience",
    "talk": "Human Biomodels as an alternative to animal models in neuroscience.",
    "date": "7 December 2026 · 14:00–15:00 · Online",
    "confirmed": true,
    "image": "./images/speakers/fabio-cavaliere-refined.jpg",
    "profile": "https://research.science.eus/investigadores/190893/detalle?lang=en",
    "bio": "Fabio Cavaliere is a senior researcher at the Achucarro Basque Center for Neuroscience and is affiliated with the Basque Biomodels Platform for Human Research in Leioa, Spain. He uses human brain models to investigate neurodegeneration.",
    "group": "Achucarro Basque Center for Neuroscience",
    "abstract": "Human brain organoids and microphysiological systems can help researchers study aspects of neurological disease that animal models capture imperfectly. This talk uses examples from Parkinson’s disease and brain ageing to discuss their potential and limitations, including cellular maturity and reproducibility."
  },
  {
    "id": 10,
    "name": "Francesco Paolo Casale",
    "group": "Human Technopole / Helmholtz Munich / Technical University of Munich",
    "role": "Senior Research Group Leader · Human Technopole; Principal Investigator · Helmholtz Munich",
    "affiliations": "Human Technopole, Milan, Italy · Helmholtz Munich, Munich, Germany · Faculty of Informatics, Technical University of Munich, Garching, Germany",
    "image": "./images/speakers/francesco-paolo-casale.png",
    "talk": "AI in Human Genetics: Linking Genetic Variation to Phenotypes Across Scales",
    "date": "7 December 2026 · 15:30–16:30 CET · Online",
    "confirmed": true,
    "bio": "Paolo Casale leads research groups at Human Technopole and Helmholtz Munich and is affiliated with the Technical University of Munich. He develops AI methods that integrate human genetics and multimodal biological data. He holds a PhD from the University of Cambridge and EMBL-EBI.",
    "source": "https://docs.google.com/document/d/1xugZ5_px0iw0MkkSrXiAqIkZS16xJ169IcPTXoir0FU/edit",
    "abstract": "This talk shows how AI can measure traits from histology and retinal images and link them to genetic variation. It also introduces RisQ, a framework that learns shared patterns of disease risk from biobank data to support prediction and genetic discovery.",
    "profile": "https://humantechnopole.it/en/people/francesco-paolo-casale/"
  },
  {
    "id": 5,
    "name": "Prof. Dr. med. Peter Mertens",
    "role": "Director, University Clinic for Kidney and Hypertension Diseases · University Hospital Magdeburg",
    "talk": "Machine learning to understand nerve health status",
    "date": "7 December 2026 · 16:30–17:30",
    "confirmed": true,
    "image": "./images/speakers/peter-mertens-refined.jpg",
    "profile": "https://www.ovgu.de/Mertens.html",
    "bio": "Peter Mertens has directed the Clinic of Nephrology, Hypertension, Diabetes and Endocrinology at University Hospital Magdeburg since 2009. His team develops clinical decision support using machine learning and sensor data to study nerve health and frailty.",
    "group": "Otto von Guericke University Magdeburg / University Medicine Magdeburg",
    "abstract": "The talk explores how foot-sensor data and machine learning can help detect nerve damage. It draws on the team’s work with a gamified platform to assess nerve health and cognition and predict frailty."
  },
  {
    "id": 3,
    "name": "Prof. Dr. rer. nat. Christoph Hoeschen",
    "role": "Head of the Chair of Medical Systems Technology · OVGU",
    "talk": "AI in medical imaging and diagnostics – opportunities and challenges with respect to patient care and safety",
    "date": "8 December 2026 · 09:00–10:00",
    "confirmed": true,
    "image": "./images/speakers/christoph-hoeschen-refined.jpg",
    "profile": "https://www.lms.ovgu.de/lms/en/Group+Members/Head+of+the+group/Prof_+Dr_+rer_+nat_+Christoph+Hoeschen-p-40.html",
    "bio": "Christoph Hoeschen leads the Chair of Medical Systems Technology at OVGU. His research covers medical imaging, radiation protection and intelligent healthcare systems to improve diagnostic information and patient care.",
    "group": "Otto von Guericke University Magdeburg / University Medicine Magdeburg",
    "abstract": "The talk considers how AI can improve the information clinicians obtain from medical images. It also addresses the challenges of introducing AI into diagnostic workflows while protecting patient care and safety."
  },
  {
    "id": 8,
    "name": "Prof. Dr. med. habil. Stephan Fricke",
    "image": "./images/speakers/stephan-fricke.png",
    "profile": "https://knep.med.ovgu.de/gci/en/index.php?id=908&lang=en&site=gci",
    "role": "Director, Institute of Clinical Immunology and Cell Therapeutics · University Medicine Magdeburg",
    "talk": "Human-Centered AI in CAR T-Cell Therapy: Supporting Clinical Decisions Under Uncertainty",
    "date": "8 December 2026 · 10:00–11:00 · Shared session",
    "confirmed": true,
    "bio": "Stephan Fricke directs the Institute of Clinical Immunology and Cell Therapeutics at University Medicine Magdeburg. His research focuses on translating cell and gene therapies, including CAR T-cell therapeutics, into clinical practice.",
    "group": "Otto von Guericke University Magdeburg / University Medicine Magdeburg",
    "abstract": "The talk explores how human-centered AI can support clinical decisions in CAR T-cell therapy. It focuses on how care teams can interpret available information and exercise judgment under uncertainty."
  },
  {
    "id": 7,
    "name": "Prof. Dr. Luca Simeoni",
    "role": "Research Group Leader, Institute of Molecular and Clinical Immunology · OVGU",
    "talk": "Inside the CAR T Cell: From Activation to Function with AI-Assisted Hypothesis Generation",
    "date": "8 December 2026 · 10:00–11:00 · Shared session",
    "confirmed": true,
    "image": "./images/speakers/luca-simeoni-refined.jpg",
    "profile": "https://forschung-sachsen-anhalt.de/pl/simeoni-82434",
    "bio": "Luca Simeoni leads a research group at Otto von Guericke University Magdeburg. He studies T-cell signalling, immune-cell activation and therapeutic strategies for modulating immune responses.",
    "group": "Otto von Guericke University Magdeburg / University Medicine Magdeburg",
    "abstract": "The talk examines how CAR T-cell activation relates to cell function. It considers how AI can help researchers identify patterns and formulate hypotheses for experimental investigation."
  },
  {
    "id": 2,
    "name": "Dr. Danny Schott",
    "role": "Postdoctoral Researcher, Virtual and Augmented Reality Group · OVGU",
    "talk": "Talking Hearts and Virtual Colleagues: Designing AI-Enhanced Medical VR with Learners and Educators",
    "date": "8 December 2026 · 11:00–12:00",
    "confirmed": true,
    "image": "./images/speakers/danny-schott-refined.jpg",
    "profile": "https://www.var.ovgu.de/lab_member/dr-danny-schott/",
    "bio": "Danny Schott is a postdoctoral researcher in the Virtual and Augmented Reality Group at Otto von Guericke University Magdeburg. He combines interaction design, extended reality and AI for medical education. His doctorate on immersive medical education received the faculty’s Best Dissertation Award.",
    "group": "Otto von Guericke University Magdeburg / University Medicine Magdeburg",
    "abstract": "Drawing on work with medical educators and students, the talk follows the development of immersive anatomy learning and a knowledge-grounded conversational agent. It examines how voice, role, appearance and turn-taking shape presence, agency and trust in medical VR."
  },
  {
    "id": 11,
    "name": "Riccardo Mazzola",
    "role": "Interdisciplinary Centre for AI Applications · Università Guglielmo Marconi, Rome",
    "talk": "Keeping the Human in the Loop: Designing a Trustworthy Virtual Coach from Wearable and Sweat-Biosensor Data",
    "date": "8 December 2026 · 13:00–14:00",
    "confirmed": true,
    "image": "./images/speakers/riccardo-mazzola.jpg",
    "profile": "https://www.linkedin.com/in/riccardo-mazzola/",
    "bio": "Riccardo Mazzola presents the Virtual Coach project from the Interdisciplinary Centre for AI Applications at Università Guglielmo Marconi in Rome. It brings together biosensor data, physiological validation and explainable AI for amateur endurance coaching.",
    "group": "Università Guglielmo Marconi",
    "abstract": "The talk presents a virtual coach that combines wearable and sweat-biosensor data. It covers how the team validates sensor readings, models fatigue and recovery with interpretable measures, and explains results so coaches can make the final decision."
  },
  {
    "id": 6,
    "name": "Dipl.-Inf. Lars Dornheim",
    "role": "Founder · Dornheim Medical Images GmbH",
    "talk": "Digital Twins in Medicine – Has AI Already Solved the Segmentation Problem?",
    "date": "8 December 2026 · 14:00–15:00",
    "confirmed": true,
    "image": "./images/speakers/lars-dornheim-refined.jpg",
    "profile": "https://www.dornheim.tech/en/about.html",
    "bio": "Lars Dornheim is a computer scientist and founder of Dornheim Medical Images. His work combines medical image analysis, AI and interactive 3D visualization to develop software for research and clinical decision support.",
    "group": "Dornheim Medical Images GmbH",
    "abstract": "The talk examines what AI can already do in medical image segmentation for digital twins. It asks where challenges remain in creating usable 3D representations for research and clinical decision support."
  },
  {
    "id": 1,
    "name": "Celina Messner",
    "image": "./images/speakers/celina-messner.png",
    "profile": "https://de.linkedin.com/in/celinamessner",
    "role": "Head of Product, Conversational AI · HealthyCloud GmbH (HASOMED Group)",
    "talk": "Synthetic therapy as a blue print of how to integrate AI into human-centered processes",
    "date": "8 December 2026 · 15:30–16:30",
    "confirmed": true,
    "bio": "Celina Messner is Head of Product for Conversational AI at HealthyCloud GmbH, part of the HASOMED Group. Her work focuses on developing conversational AI solutions for therapy and patient care.",
    "group": "HASOMED",
    "abstract": "This joint talk uses synthetic therapy to explore how conversational AI can fit into human-centered workflows. It brings together product design and clinical psychology to consider the needs of patients and care teams."
  },
  {
    "id": 9,
    "name": "Lea Schäfer",
    "group": "HASOMED",
    "image": "./images/speakers/lea-schaefer.png",
    "profile": "https://de.linkedin.com/in/lea-sch%C3%A4fer-1b3894103",
    "role": "Science Officer · HealthyCloud GmbH / HASOMED Tech (HASOMED Group)",
    "talk": "Synthetic therapy as a blue print of how to integrate AI into human-centered processes",
    "date": "8 December 2026 · 15:30–16:30",
    "confirmed": true,
    "bio": "Lea Schäfer is a clinical psychologist, researcher and Science Officer at HealthyCloud GmbH / HASOMED Tech, part of the HASOMED Group. She brings a clinical psychology perspective to the joint talk on synthetic therapy.",
    "abstract": "This joint talk uses synthetic therapy to explore how conversational AI can fit into human-centered workflows. It brings together product design and clinical psychology to consider the needs of patients and care teams."
  }
];

const schedule = [
  {
    day: "Day 01", date: "7 December 2026", weekday: "Monday",
    items: [
      { time: "13:00 – 14:00", type: "session", title: "Welcome", speaker: "Prof. Dr.-Ing. Ernesto W. De Luca" },
      { time: "14:00 – 15:00", type: "talk", title: "Human Biomodels as an alternative to animal models in neuroscience.", speaker: "Dr. Fabio Cavaliere · Online" },
      { time: "15:00 – 15:30", type: "break", title: "Coffee Break" },
      { time: "15:30 – 16:30", type: "talk", title: "AI in Human Genetics: Linking Genetic Variation to Phenotypes Across Scales", speaker: "Francesco Paolo Casale · Human Technopole / Helmholtz Munich / Technical University of Munich · Online (CET)" },
      { time: "16:30 – 17:30", type: "talk", title: "Machine learning to understand nerve health status", speaker: "Prof. Dr. med. Peter Mertens" },
      { time: "17:30 – 18:30", type: "special", title: "Meet and Greet", speaker: "For invited speakers" }
    ]
  },
  {
    day: "Day 02", date: "8 December 2026", weekday: "Tuesday",
    items: [
      { time: "08:00 – 09:00", type: "break", title: "Welcome Coffee" },
      { time: "09:00 – 10:00", type: "talk", title: "AI in medical imaging and diagnostics – opportunities and challenges with respect to patient care and safety", speaker: "Prof. Dr. rer. nat. Christoph Hoeschen" },
      { time: "10:00 – 11:00", type: "talk", title: "Human-Centered AI in CAR T-Cell Therapy: Supporting Clinical Decisions Under Uncertainty / Inside the CAR T Cell: From Activation to Function with AI-Assisted Hypothesis Generation", speaker: "Prof. Dr. med. habil. Stephan Fricke + Prof. Dr. Luca Simeoni" },
      { time: "11:00 – 12:00", type: "talk", title: "Talking Hearts and Virtual Colleagues: Designing AI-Enhanced Medical VR with Learners and Educators", speaker: "Dr. Danny Schott" },
      { time: "12:00 – 13:00", type: "break", title: "Lunch Break" },
      { time: "13:00 – 14:00", type: "talk", title: "Keeping the Human in the Loop: Designing a Trustworthy Virtual Coach from Wearable and Sweat-Biosensor Data", speaker: "Riccardo Mazzola" },
      { time: "14:00 – 15:00", type: "talk", title: "Digital Twins in Medicine – Has AI Already Solved the Segmentation Problem?", speaker: "Dipl.-Inf. Lars Dornheim" },
      { time: "15:00 – 15:30", type: "break", title: "Coffee Break" },
      { time: "15:30 – 16:30", type: "talk", title: "Synthetic therapy as a blue print of how to integrate AI into human-centered processes", speaker: "Celina Messner + Lea Schäfer · HASOMED" },
      { time: "16:30 – 17:30", type: "special", title: "Discussion and Incubator Introduction", speaker: "Innovation Xperience Incubator" }
    ]
  }
];

const organisers = [
  { group: "General Chair", name: "Prof. Dr.-Ing. Ernesto William De Luca", role: "Head, Human-Centred Artificial Intelligence Research Group", image: "./images/organisers/ernesto.jpg", email: "ernesto.deluca@ovgu.de", website: "https://ernestodeluca.eu/cv" },
  { group: "Local Organising Committee", name: "M.Sc. Het Darshan Mehta", role: "PhD Researcher · HCAI, OVGU", image: "./images/organisers/het.jpeg", email: "het.mehta@ovgu.de", website: "https://hetmehta.eu/" },
  { group: "Local Organising Committee", name: "M.Sc. Iveta Jaroscakova", role: "Innovation Experience Incubator Coordinator", image: "./images/organisers/iveta.jpeg", email: "iveta.jaroscakova@ovgu.de", website: "https://www.hcai.ovgu.de/" },
  { group: "Local Organising Committee", name: "M.Sc. Gaetano Dibenedetto", role: "Postdoc · HCAI, OVGU", image: "./images/organisers/gaetano-portrait.jpg" },
  { group: "Local Organising Committee", name: "M.Sc. Oleeviya Babu Poikarayil", role: "PhD Student · HCAI, OVGU", image: "./images/organisers/oleeviya.jpg", email: "oleeviya.babu@ovgu.de", website: "https://hcai.ovgu.de/dtdh/de/Team/Wissenschaftliche+Mitarbeiter/Oleeviya-p-957.html" },
  { group: "Staff", name: "B.Sc. Gavin Rony Correia", role: "", image: "./images/organisers/gavin.jpeg", email: "gavin.correia@gei.de", website: "https://www.hcai.ovgu.de/" },
  { group: "Staff", name: "B.Sc. Shivnandini Ravikumar Chinnannvar", role: "", image: "./images/organisers/shivnandini.jpeg", email: "shivnandini.chinnannvar@gei.de", website: "https://www.hcai.ovgu.de/" },
  { group: "Staff", name: "B.Sc. Yashashwini Sidramappa Awate", role: "", image: "./images/organisers/yashashwini-awate.jpg", email: "yashashwini.awate@ovgu.de", website: "https://de.linkedin.com/in/yashashwini-awate-b2abb4227" }
];

const topics = ["Responsible AI", "Explainable AI", "Bias & Fairness", "Legal AI", "Personalised Interfaces", "Information Ethics", "Privacy & Safety", "Human-Centred AI"];

function AuroraCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let frame, width, height, particles = [];
    const resize = () => {
      width = canvas.width = window.innerWidth * Math.min(devicePixelRatio, 2);
      height = canvas.height = window.innerHeight * Math.min(devicePixelRatio, 2);
      ctx.scale(Math.min(devicePixelRatio, 2), Math.min(devicePixelRatio, 2));
      particles = Array.from({ length: Math.min(65, Math.floor(innerWidth / 18)) }, () => ({
        x: Math.random() * innerWidth, y: Math.random() * innerHeight,
        z: Math.random() * 1.2 + .25, r: Math.random() * 1.4 + .3
      }));
    };
    const render = (t = 0) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      particles.forEach((p, i) => {
        p.y -= .035 * p.z;
        p.x += Math.sin(t * .00025 + i) * .025;
        if (p.y < -10) p.y = innerHeight + 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(173,216,255,${.12 + p.z * .18})`;
        ctx.fill();
      });
      frame = requestAnimationFrame(render);
    };
    resize(); render();
    addEventListener("resize", resize);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}

function HeroDepth() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const move = ({ clientX, clientY }) => {
      const x = (clientX / innerWidth - .5) * 2;
      const y = (clientY / innerHeight - .5) * 2;
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return (
    <div ref={ref} className="hero-depth" aria-hidden="true">
      <div className="depth-halo halo-one" />
      <div className="depth-halo halo-two" />
      <div className="depth-ring ring-one" />
      <div className="depth-ring ring-two" />
      <div className="light-ribbon ribbon-one" />
      <div className="light-ribbon ribbon-two" />
    </div>
  );
}

const FadeIn = ({ children, className = "", delay = 0 }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: .75, delay, ease: [.16, 1, .3, 1] }}>{children}</motion.div>
);

const pageHref = page => `#/${page === "home" ? "" : page}`;

function Header({ page }) {
  const [open, setOpen] = useState(false);
  const links = [["home", "Home"], ["speakers", "Speakers"], ["schedule", "Schedule"], ["organisers", "Organisers"]];
  return (
    <header className="nav-shell">
      <nav className="nav glass">
        <a className="brand" href="#/" aria-label="HCAI home">
          <span className="brand-mark"><i /><i /><i /></span>
          <span>HCAI <b>2026</b></span>
        </a>
        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map(([route, label]) => <a className={page === route ? "active" : ""} key={route} href={pageHref(route)} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="https://forms.gle/2ajqTr4CAzZLPVUR9" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Register <ArrowRight size={15} /></a>
        </div>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <HeroDepth />
      <div className="orb orb-a" /><div className="orb orb-b" /><div className="orb orb-c" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-inner hero-identity">
        <motion.div className="hero-lockup" initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [.16, 1, .3, 1] }}>
          <div className="hero-overline"><span /> 4th Human-centred artificial intelligence symposium <span /></div>
          <div className="hcai-word" aria-label="HCAI">
            <span>HC</span><span className="ai-word">AI</span>
          </div>
          <div className="symposium-line"><span>Symposium</span><b>2026</b></div>
          <p>AI in Healthcare – Innovation with a Human Focus.</p>
        </motion.div>

        <motion.div className="magdeburg-scene" initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: 1.15, ease: [.16, 1, .3, 1] }} aria-hidden="true">
          <div className="scene-moon"><i /><i /><i /></div>
          <svg viewBox="0 0 1200 275" role="img">
            <defs>
              <linearGradient id="cityFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7de7e2" stopOpacity=".22" />
                <stop offset="1" stopColor="#7569ff" stopOpacity=".03" />
              </linearGradient>
              <linearGradient id="cityStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#7188ff" />
                <stop offset=".48" stopColor="#aafcf3" />
                <stop offset="1" stopColor="#a477ff" />
              </linearGradient>
              <filter id="cityGlow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <g className="city-back" fill="url(#cityFill)" stroke="url(#cityStroke)" strokeWidth="1.4">
              <path d="M0 238V205h45v-24h39v28h37v-45h25v-28h23v70h37v-18h30v50z"/>
              <path d="M982 238v-50h37v-24h21v-54h19v54h25v24h38v-35h22v35h56v50z"/>
            </g>
            <g className="cathedral" fill="url(#cityFill)" stroke="url(#cityStroke)" strokeWidth="1.6" filter="url(#cityGlow)">
              <path d="M245 238V101h24V64l17-48 17 48v37h26V58l17-48 17 48v43h23v137z"/>
              <path d="M269 101V71h34v30m26 0V66h34v35M279 75h14m46-3h14"/>
              <path d="M286 16v48m60-54v48M281 43h10m60-6h-10"/>
              <path d="M386 238V129l53-27 55 27v109M386 132h108M412 119v119m55-119v119"/>
              <path d="M267 238h227M302 238v-95h54v95M319 143v95m20-95v95"/>
              <circle cx="329" cy="121" r="9"/><path d="M329 112v18m-9-9h18"/>
            </g>
            <g className="campus" fill="url(#cityFill)" stroke="url(#cityStroke)" strokeWidth="1.35">
              <path d="M494 238v-61h102v61m-90-61v-24h77v24m-62-24v-24h47v24"/>
              <path d="M596 238v-80h74v80m12 0v-105h25v105m-17-105V91h9v42"/>
              <path d="M707 238v-51h90l18 18v33m-105-34h91"/>
              <path d="M815 238v-78h40v78m9 0v-111h18v111m-9-111V95h5v32"/>
              <path d="M882 238v-66h96v66m-82-66v-29h65v29"/>
            </g>
            <g className="bridge" fill="none" stroke="url(#cityStroke)" strokeWidth="2">
              <path d="M42 244h1116M94 244v-44h1012v44M94 203c157 0 147 41 285 41s173-41 323-41 174 41 404 41"/>
              <path d="M128 202v42m80-36v36m80-17v17m80-1v1m80-19v19m80-37v37m80-41v41m80-34v34m80-14v14m80-1v1m80-20v20m80-38v38m80-43v43"/>
            </g>
            <path className="river-line" d="M0 256c120-19 205 15 330 0s230 16 367 0 281 17 503-2" fill="none" stroke="url(#cityStroke)" strokeWidth="1.2"/>
          </svg>
          <div className="scene-label"><span>Magdeburg</span><i />52.1205° N</div>
        </motion.div>

        <motion.div className="event-strip glass hero-event-strip" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .75, duration: .8 }}>
          <div><CalendarDays /><span><small>Save the date</small>7—8 Dec 2026</span></div>
          <i />
          <div><MapPin /><span><small>Meet us in</small>Magdeburg, Germany</span></div>
          <a className="hero-register" href="https://forms.gle/2ajqTr4CAzZLPVUR9" target="_blank" rel="noopener noreferrer">Register <ArrowRight size={15} /></a>
        </motion.div>
      </div>
      <div className="scroll-cue"><span /> Scroll to discover</div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <FadeIn className="section-intro">
          <span className="kicker">01 · About the symposium</span>
          <h2>Better AI begins with<br /><em>human questions.</em></h2>
        </FadeIn>
        <div className="about-layout">
          <FadeIn className="about-copy">
            <p className="large-copy">HCAI@OVGU unites experts from academia and industry to explore how intelligent technology can remain transparent, fair, safe, and deeply human.</p>
            <p>Hosted by the Human-Centred Artificial Intelligence Research Group at Otto von Guericke University Magdeburg, the symposium creates space for ideas across computer science, psychology, sociology, law, medicine, and business.</p>
          </FadeIn>
          <FadeIn className="topic-cloud glass" delay={.15}>
            <div className="cloud-orbit"><span>H</span><span>C</span><span>A</span><span>I</span><b>◎</b></div>
            <div className="topic-list">{topics.map((topic, i) => <span key={topic} style={{ "--i": i }}>{topic}</span>)}</div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const partners = [
    { name: "Human-Centred Artificial Intelligence, OVGU", href: "https://www.hcai.ovgu.de/", image: "./images/partners/hcai.png" },
    { name: "Otto von Guericke University Magdeburg", href: "https://www.ovgu.de/", image: "./images/partners/ovgu.png" },
    { name: "Università degli Studi Guglielmo Marconi", href: "https://www.unimarconi.it/", image: "./images/partners/unimarconi.webp" },
    { name: "Leibniz-Institut für Bildungsmedien | Georg-Eckert-Institut", href: "https://www.gei.de/", image: "./images/partners/gei.jpg", logoClass: "partner-logo--gei" },
    { name: "Experimentelle Fabrik Magdeburg", href: "https://www.exfa.de/", image: "./images/partners/experimentelle-fabrik.png" },
    { name: "Investitionsbank Sachsen-Anhalt", href: "https://www.ib-sachsen-anhalt.de/de/", image: "./images/partners/investitionsbank.png" },
    { name: "Sachsen-Anhalt and European Union (EFRE)", href: "https://europa.sachsen-anhalt.de/europapolitik/eu-foerderprogramme", image: "./images/partners/sachsen-anhalt-eu-efre.webp" }
  ];
  return (
    <section className="partner-band" aria-label="Partners and supporters">
      <div className="container">
        <FadeIn className="partner-shell glass">
          <div className="partner-heading"><span>Hosted and supported by</span><i /></div>
          <div className="partner-grid">
            {partners.map(partner => <a className={`partner-logo ${partner.logoClass || ""}`} href={partner.href} target="_blank" rel="noreferrer" aria-label={partner.name} key={partner.name}><img src={partner.image} alt={partner.name} loading="lazy" /></a>)}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Impressum() {
  return (
    <section className="section inner-page-section legal-section">
      <div className="container legal-container">
        <FadeIn className="section-intro">
          <span className="kicker">Legal notice</span>
          <h2>Impressum</h2>
        </FadeIn>
        <FadeIn className="legal-card glass" delay={.08}>
          <h3>Angaben gemäß § 5 DDG und § 18 MStV</h3>
          <p><strong>Otto-von-Guericke-Universität Magdeburg</strong><br />Körperschaft des öffentlichen Rechts<br />Universitätsplatz 2<br />39106 Magdeburg<br />Deutschland</p>
          <h3>Vertretungsberechtigt</h3>
          <p>Die Otto-von-Guericke-Universität Magdeburg wird vertreten durch den Rektor:<br /><strong>Prof. Dr.-Ing. Jens Strackeljan</strong></p>
          <h3>Kontakt</h3>
          <p>Telefon: <a href="tel:+493916701">+49 391 67-01</a><br />E-Mail: <a href="mailto:rektor@ovgu.de">rektor@ovgu.de</a><br />Internet: <a href="https://www.ovgu.de/" target="_blank" rel="noreferrer">www.ovgu.de</a></p>
          <h3>Redaktionell verantwortlich</h3>
          <p><strong>M.Sc. Het Darshan Mehta</strong><br />Human-Centred Artificial Intelligence Research Group<br />Otto-von-Guericke-Universität Magdeburg<br />Universitätsplatz 2<br />39106 Magdeburg<br />E-Mail: <a href="mailto:het.mehta@ovgu.de">het.mehta@ovgu.de</a></p>
          <h3>Zuständige Aufsichtsbehörde</h3>
          <p>Ministerium für Wissenschaft, Energie, Klimaschutz und Umwelt des Landes Sachsen-Anhalt<br />Leipziger Straße 58<br />39112 Magdeburg<br />E-Mail: <a href="mailto:poststelle@mwu.sachsen-anhalt.de">poststelle@mwu.sachsen-anhalt.de</a></p>
          <h3>Umsatzsteuer-Identifikationsnummer</h3>
          <p>DE 139 238 413</p>
          <h3>Haftung für externe Links</h3>
          <p>Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte die Otto-von-Guericke-Universität Magdeburg keinen Einfluss hat. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich.</p>
          <p className="legal-source">Weitere rechtliche Informationen finden Sie im <a href="https://www.ovgu.de/Impressum.html" target="_blank" rel="noreferrer">zentralen Impressum der OVGU</a>.</p>
        </FadeIn>
      </div>
    </section>
  );
}

function Speakers() {
  return (
    <section className="section inner-page-section speakers-section">
      <div className="container">
        <FadeIn className="section-intro row">
          <div><span className="kicker">2026 speakers</span><h2>Meet the voices<br /><em>shaping the conversation.</em></h2></div>
          <p>Explore the speakers and talks at HCAI Symposium 2026.</p>
        </FadeIn>
        <div className="speaker-groups">
          {[...new Set(speakers.map(speaker => speaker.group))].map(group => (
            <section className="speaker-organisation" key={group} aria-label={group}>
              <h3 className="speaker-organisation-title">{group}</h3>
              <div className="speaker-grid">
                {speakers.filter(speaker => speaker.group === group).map((speaker, i) => (
                  <FadeIn key={speaker.id} className={`speaker-card glass confirmed-card ${speaker.image ? "has-photo" : "no-photo"}`} delay={(i % 2) * .06}>
                    <div className={`speaker-avatar ${speaker.image ? "speaker-photo" : "speaker-photo-blank"}`} aria-hidden={!speaker.image || undefined}>
                      {speaker.image && <img src={speaker.image} alt={speaker.name} loading="lazy" />}
                    </div>
                    <div className="speaker-info">
                      <span className="speaker-number">{String(speakers.indexOf(speaker) + 1).padStart(2, "0")}</span>
                      <h3>{speaker.name}</h3><p>{speaker.role}</p>
                      {speaker.date !== null && <div className="speaker-date"><CalendarDays size={13} />{speaker.date || "Date and time TBA"}</div>}
                      {speaker.affiliations && <p className="speaker-affiliations">{speaker.affiliations}</p>}
                      <p className="speaker-bio">{speaker.bio || "Biography TBA"}</p>
                      <div className="talk-title">{speaker.talk || "Talk title TBA"}</div>
                      <div className="talk-abstract"><h4>Talk overview</h4><p>{speaker.abstract}</p></div>
                      {speaker.profile && <a className="speaker-profile" href={speaker.profile} target="_blank" rel="noreferrer">Speaker profile <ExternalLink size={13} /></a>}
                    </div>
                  </FadeIn>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

function Schedule() {
  return (
    <section className="section inner-page-section schedule-section">
      <div className="container">
        <FadeIn className="schedule-page-head">
          <div><span className="kicker">2026 programme</span><h2>Two days.<br /><em>One shared future.</em></h2></div>
          <p>The two-day programme brings together expert talks, shared discussion, and time to connect. Individual talk titles will be announced soon.</p>
        </FadeIn>
        <div className="schedule-days">
          {schedule.map((day, dayIndex) => <FadeIn className="schedule-day glass" key={day.day} delay={dayIndex * .1}>
            <div className="schedule-day-head"><div><small>{day.day} · {day.weekday}</small><h3>{day.date}</h3></div><CalendarDays /></div>
            <div className="schedule-list">
              {day.items.map((item, index) => <div className={`schedule-item ${item.type}`} key={`${day.day}-${index}`}>
                {item.time ? <time>{item.time}</time> : <span aria-hidden="true" />}
                <div><h4>{item.title}</h4>{item.speaker && <p>{item.speaker}</p>}</div>
              </div>)}
            </div>
          </FadeIn>)}
        </div>
      </div>
    </section>
  );
}

function Organisers() {
  const groups = [...new Set(organisers.map(person => person.group))];
  return (
    <section className="section inner-page-section organisers-section">
      <div className="container">
        <FadeIn className="section-intro row">
          <div><span className="kicker">Behind the symposium</span><h2>Meet the team<br /><em>making it happen.</em></h2></div>
          <p>The HCAI Symposium is organised by the Human-Centred Artificial Intelligence Research Group at OVGU Magdeburg.</p>
        </FadeIn>
        {groups.map(group => <div className="organiser-group" key={group}>
          <div className="group-heading"><span>{group}</span><i /></div>
          <div className="organiser-grid">
            {organisers.filter(person => person.group === group).map((person, index) =>
              <FadeIn className="organiser-card glass" key={person.name} delay={index * .07}>
                <div className={person.containPortrait ? "organiser-photo organiser-photo--contain" : "organiser-photo"}><img src={person.image} alt={person.name} loading="lazy" /></div>
                <div className="organiser-info"><h3>{person.name}</h3>{person.role && <p>{person.role}</p>}{(person.email || person.website) && <div className="organiser-links">
                   {person.email && <a href={`mailto:${person.email}`}><Mail size={14} />{person.email}</a>}
                   {person.website && <a href={person.website} target="_blank" rel="noreferrer"><Globe size={14} />Profile</a>}
                 </div>}</div>
              </FadeIn>
            )}
          </div>
        </div>)}
      </div>
    </section>
  );
}

function Venue() {
  return (
    <section id="venue" className="section venue-section">
      <div className="container venue-grid">
        <FadeIn className="venue-visual">
          <div className="map-grid" /><div className="map-glow" />
          <div className="pin"><span><MapPin /></span><i /></div>
          <div className="location-card glass"><small>52.1404° N · 11.6447° E</small><strong>Experimentelle Fabrik</strong><span>Innovation Xperience Incubator · Sandtorstraße 23 · Magdeburg</span></div>
        </FadeIn>
        <FadeIn className="venue-copy" delay={.12}>
          <span className="kicker">04 · The place</span>
          <h2>Ideas need<br /><em>room to meet.</em></h2>
          <p>Join us at the Innovation Xperience Incubator in the Experimentelle Fabrik—an innovation landmark beside the Elbe and at the heart of Otto von Guericke University’s research campus.</p>
          <a className="text-link" href="https://maps.google.com/?q=Sandtorstr.+23,+39106+Magdeburg" target="_blank" rel="noreferrer">Open in Maps <ExternalLink size={16} /></a>
          <div className="help-card glass"><span className="help-icon"><Mail /></span><div><small>Need help?</small><h3>Contact Het Darshan Mehta</h3><a href="mailto:het.mehta@ovgu.de">het.mehta@ovgu.de <ArrowRight size={14} /></a></div></div>
        </FadeIn>
      </div>
    </section>
  );
}

function Registration() {
  return (
    <section id="registration" className="section registration">
      <div className="container">
        <FadeIn className="registration-card glass">
          <div className="reg-orb" />
          <span className="kicker">HCAI Symposium 2026</span>
          <h2>Be part of what<br />comes <em>next.</em></h2>
          <p>Seats are limited. Register your interest and join the conversation shaping a more human future for artificial intelligence.</p>
          <a className="button light" href="https://forms.gle/2ajqTr4CAzZLPVUR9" target="_blank" rel="noopener noreferrer">Register your interest <ArrowRight size={18} /></a>
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footer-top">
        <div><a className="brand footer-brand" href="#/"><span className="brand-mark"><i /><i /><i /></span><span>HCAI <b>2026</b></span></a><p>Human-Centred Artificial Intelligence<br />Research Group · OVGU Magdeburg</p></div>
        <div className="footer-links"><div><small>Explore</small><a href="#/">Home</a><a href="#/speakers">Speakers</a><a href="#/schedule">Schedule</a><a href="#/organisers">Organisers</a><a href="#/impressum">Impressum</a></div><div><small>Need help?</small><a href="mailto:het.mehta@ovgu.de">Het Darshan Mehta</a><a href="mailto:het.mehta@ovgu.de">het.mehta@ovgu.de</a></div></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 HCAI Research Group, Otto von Guericke University Magdeburg.</span><div><a href="#" aria-label="Twitter"><Twitter size={17} /></a><a href="#" aria-label="LinkedIn"><Linkedin size={17} /></a></div></div>
    </footer>
  );
}

function useRoute() {
  const read = () => (location.hash.replace(/^#\/?/, "").split("?")[0] || "home");
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const change = () => { const next = read(); setRoute(next === "register" ? "home" : next); if (next === "register") setTimeout(() => document.getElementById("registration")?.scrollIntoView(), 60); else scrollTo(0, 0); };
    addEventListener("hashchange", change); change();
    return () => removeEventListener("hashchange", change);
  }, []);
  return route;
}

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const page = useRoute();
  const content = page === "speakers" ? <Speakers /> : page === "schedule" ? <Schedule /> : page === "organisers" ? <Organisers /> : page === "impressum" ? <Impressum /> : <><Hero /><About /><Venue /><Registration /><Partners /></>;
  return <>
    <motion.div className="scroll-progress" style={{ scaleX }} />
    <AuroraCanvas /><div className="noise" />
    <Header page={page} /><main>{content}</main><Footer />
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
