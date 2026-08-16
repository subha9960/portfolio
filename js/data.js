/* =========================================================
   PORTFOLIO DATA STORE - SUBHAMOY PANJA
   Strictly grounded in CV & user specifications
   ========================================================= */

const PORTFOLIO_DATA = {
  profile: {
    name: "Subhamoy Panja",
    headline: "Chemical Engineering × Machine Learning",
    subhead: "Chemical Engineering student at Jadavpur University building intelligent solutions for industrial systems, predictive maintenance, and data-driven engineering.",
    email: "subhomoypanja256@gmail.com",
    linkedin: "https://linkedin.com/in/subhamoy-panja-7b5511260",
    github: "https://github.com/subha9960",
    phone: "+91-9339204526",
    location: "Kolkata, West Bengal, India",
    cvPath: "/docs/Subhamoy_Panja_CV.pdf",
    imagePath: "/assets/profile.png"
  },

  stats: [
    { number: "Jadavpur University", label: "B.E. Chemical Engineering", icon: "graduation-cap" },
    { number: "Machine Learning", label: "Predictive Maintenance & RUL Prediction", icon: "cpu" },
    { number: "Industrial Exposure", label: "IOCL Haldia Refinery & NIT Durgapur", icon: "factory" },
    { number: "Engineering Projects", label: "SCADA Analytics & Machine Learning", icon: "terminal" }
  ],

  skills: [
    {
      category: "Programming & Tools",
      icon: "code",
      items: ["Python", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Jupyter Notebook", "Git", "GitHub", "Power BI", "Multisim"]
    },
    {
      category: "Machine Learning",
      icon: "brain",
      items: ["Machine Learning", "Fault Detection & Diagnosis (FDD)", "Predictive Maintenance", "Remaining Useful Life (RUL)", "Condition Monitoring", "Feature Engineering", "Exploratory Data Analysis (EDA)", "Time-Series Analysis", "Regression & Classification"]
    },
    {
      category: "Engineering",
      icon: "activity",
      items: ["Chemical Engineering", "Distillation Column Dynamics", "Process Engineering", "Refinery Operations", "Vacuum Distillation Unit (VDU)", "Dewaxing Unit", "Lube Oil Block", "Industrial Pumps", "Cooling Towers", "Process Safety", "Safety Interlocks", "SCADA / Sensor Data"]
    },
    {
      category: "Professional Skills",
      icon: "users",
      items: ["Leadership", "Teamwork", "Communication", "Problem Solving", "Time Management", "Project Management", "Adaptability"]
    }
  ],

  experiences: [
    {
      id: "insanalytics",
      role: "Machine Learning Intern — Turbine Component Life Prediction",
      company: "Insanalytics",
      location: "Remote",
      period: "05/2026 – Present",
      isCurrent: true,
      points: [
        "Analyzed degradation mechanisms of industrial turbine components under varying operational conditions to model asset reliability and failure patterns.",
        "Worked with time-series sensor data for reliability assessment and failure prediction.",
        "Contributed to a Python-based predictive maintenance framework for Remaining Useful Life (RUL) estimation.",
        "Performed feature engineering and condition-monitoring analysis.",
        "Developed health indicators from operational and condition-monitoring parameters.",
        "Supported component-level degradation and maintenance analysis."
      ],
      conceptFlow: [
        { step: "01", title: "Sensor Data", desc: "Vibration, Temp, Pressure & Flow Telemetry" },
        { step: "02", title: "Health Indicator", desc: "Feature Extraction & Anomaly Distillation" },
        { step: "03", title: "Degradation Profile", desc: "Time-series Component Wear Modeling" },
        { step: "04", title: "RUL Prediction", desc: "Remaining Useful Life & Failure Forecast" }
      ]
    },
    {
      id: "nit-durgapur",
      role: "Project Intern — Under Prof. Sandip Kumar Lahiri",
      company: "National Institute of Technology (NIT) Durgapur",
      location: "Durgapur, India",
      period: "04/2026 – 05/2026",
      isCurrent: false,
      points: [
        "Developed a machine learning framework to predict penicillin fermentation reactor yield from process operating parameters.",
        "Executed data preprocessing, exploratory data analysis (EDA), and feature engineering in Python.",
        "Evaluated multiple regression algorithms for yield optimization and process parameter sensitivity analysis."
      ]
    },
    {
      id: "iocl",
      role: "Process Engineering Intern",
      company: "Indian Oil Corporation Limited (IOCL) — Haldia Refinery",
      location: "Haldia, India",
      period: "12/2025 – 01/2026",
      isCurrent: false,
      points: [
        "Studied continuous petroleum refinery operations across Vacuum Distillation Unit (VDU), Dewaxing Unit, and Lube Oil Block.",
        "Gained practical exposure to cooling towers and industrial pump operations.",
        "Evaluated Process Flow Diagrams (PFDs), unit operations, safety interlocks, and standard operating procedures (SOPs).",
        "Learned about safe plant operation through discussions with managers and plant supervisors."
      ]
    }
  ],

  projects: [
    {
      id: "distillation-fdd",
      title: "Distillation Column Fault Detection & Diagnosis (FDD)",
      isOngoing: true,
      tags: ["Process Engineering", "Machine Learning", "FDD", "Distillation Column", "SCADA"],
      summary: "Currently developing an intelligent Fault Detection & Diagnosis (FDD) framework for industrial distillation columns using process sensor datasets and machine learning algorithms.",
      github: "https://github.com/subha9960/Fault-Detection-Diagnosis-FDD-/tree/main",
      problem: "Distillation columns are critical, energy-intensive separation units in chemical processes. Operational faults such as tray flooding, weeping, sensor biases, or feed composition surges severely disrupt product purity and can lead to emergency shutdowns if not diagnosed rapidly.",
      approach: "Currently analyzing multivariate distillation column sensor datasets (reboiler temperatures, column differential pressure, reflux ratios, top/bottom product compositions). Building an end-to-end Python pipeline for signal preprocessing, feature extraction, and machine learning classification to identify subtle fault signatures prior to system failure.",
      technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Distillation Telemetry", "EDA", "Fault Detection & Diagnosis (FDD)"],
      workflow: [
        "Distillation Telemetry Data Acquisition (Temps, Pressures, Flow Rates)",
        "Process Signal Preprocessing & Anomaly Filtering",
        "Feature Engineering (Multivariate Drift Ratios)",
        "Machine Learning Fault Classifier (Random Forest / Anomaly Models)",
        "Diagnostic Alert Generation for Plant Control Room"
      ],
      results: "Active open-source research repository featuring distillation column process datasets, EDA scripts, and ongoing fault detection classifier experiments."
    },
    {
      id: "hydro-rul",
      title: "Hydroelectric Turbine Predictive Maintenance & RUL Analytics",
      isOngoing: false,
      tags: ["Machine Learning", "Predictive Maintenance", "SCADA", "RUL"],
      summary: "Developed a synthetic SCADA dataset generation pipeline for hydroelectric turbines incorporating 25+ operational and condition-monitoring parameters.",
      github: "https://github.com/subha9960/hydroelectric-turbine_rul",
      problem: "Industrial hydroelectric turbines operate under complex operational stresses where sudden component failures cause severe downtime. Traditional scheduled maintenance often leads to over-servicing or unexpected catastrophic breakdown.",
      approach: "Designed an end-to-end Python predictive pipeline. Built a synthetic SCADA telemetry engine simulating 25+ sensors (hydraulic pressure, bearing temperatures, vibration frequencies, fluid flow). Extracted health indicators from degraded time-series profiles and trained RUL regression models.",
      technologies: ["Python", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "SCADA Telemetry Simulation"],
      workflow: [
        "SCADA Sensors (25+ Parameters)",
        "Data Cleaning & Signal Processing",
        "Feature Engineering & Selection",
        "Sensor Health Indicator Construction",
        "RUL Predictive Regression Modeling",
        "Maintenance Decision Support"
      ],
      results: "Successfully modeled degradation trajectories across synthetic operational stress cycles, demonstrating clear health indicator trend decay and reliable RUL estimations."
    },
    {
      id: "laliga-ml",
      title: "La Liga Winner Prediction using Machine Learning",
      isOngoing: false,
      tags: ["Machine Learning", "Python", "Web Scraping", "Random Forest"],
      summary: "Built an end-to-end predictive pipeline in Python using web scraping, data cleaning, and domain-specific feature engineering to forecast match outcomes and seasonal standings.",
      github: "https://github.com/subha9960/laliga-winner-prediction",
      problem: "Predicting match outcomes and championship winners in top-tier football leagues like La Liga requires analyzing multi-variable match statistics, form momentum, and venue dynamics.",
      approach: "Automated data extraction from historical football match archives via Python web scraping. Engineered domain features (rolling goal averages, head-to-head records, home/away performance ratios) and tuned a Random Forest classifier in Scikit-learn with feature importance analysis.",
      technologies: ["Python", "BeautifulSoup / Scrapy", "Pandas", "Scikit-learn", "Random Forest"],
      workflow: [
        "Automated Web Scraping of Match Archive",
        "Data Cleaning & Feature Formatting",
        "Domain Feature Engineering (Rolling Metrics)",
        "Random Forest Classifier Training & Tuning",
        "Standings & Outcome Forecasting"
      ],
      results: "Built a robust end-to-end match forecast pipeline with feature importance breakdown highlighting key tactical indicators impacting match victories."
    }
  ],

  industrialExposure: [
    {
      category: "Refinery Operations",
      icon: "flame",
      items: ["Vacuum Distillation Unit (VDU)", "Dewaxing Unit", "Lube Oil Block"],
      desc: "In-depth study of crude fractionation, dewaxing mechanics, and lube oil extraction."
    },
    {
      category: "Industrial Equipment",
      icon: "cog",
      items: ["Cooling Towers", "Industrial Centrifugal & Positive Displacement Pumps"],
      desc: "Practical understanding of heat rejection systems and fluid transport machinery."
    },
    {
      category: "Process Safety",
      icon: "shield-check",
      items: ["Safety Interlocks", "Standard Operating Procedures (SOPs)", "Safe Plant Operations"],
      desc: "Hands-on exposure to refinery safety protocols, trip logic, and risk mitigation."
    },
    {
      category: "Turbine Reliability",
      icon: "activity",
      items: ["Condition Monitoring", "Component Degradation", "RUL Estimation"],
      desc: "Modeling time-series sensor degradation under fluctuating operational stress."
    }
  ],

  achievements: [
    { title: "Winner – STELMAR 2025", desc: "Technical Abstract Submission", category: "Academic / Technical", year: "2025" },
    { title: "Winner – Reel-A-Tion, Srijan", desc: "Srijan Cultural & Creative Fest", category: "Creative", year: "2024 & 2025" },
    { title: "Finalist – Tasveer 2025", desc: "IIT Guwahati Photography Competition", category: "Creative", year: "2025" },
    { title: "Winner – Photography Event", desc: "U-Turn 2023", category: "Creative", year: "2023" },
    { title: "Paschim Banga Vigyan Mancha", desc: "District Level Science Competition", category: "Science & Tech", year: "2018 & 2019" }
  ],

  leadership: [
    {
      title: "Organising Member — Bornodrik",
      event: "Bornodrik Photography Event",
      desc: "Assisted in coordinating and managing photography event activities, exhibition logistics, and participant engagement."
    },
    {
      title: "PoC Leader — ChemAthlon",
      event: "Indian Institute of Chemical Engineers (IIChE)",
      desc: "Led men's football event coordination, including team outreach, tournament scheduling, referee coordination, and match organization."
    }
  ],

  photography: {
  "quote": "Engineering is how I solve problems. Photography is how I see them.",
  "categories": [
    "All",
    "College Events",
    "Personal Clicks"
  ],
  "shots": [
    {
      "id": 1,
      "title": "Naalayak Live Concert \u2014 Sanskriti JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_01.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 2,
      "title": "Naalayak Live Concert \u2014 Sanskriti JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_02.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 3,
      "title": "Naalayak Live Concert \u2014 Sanskriti JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_03.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 4,
      "title": "Sanskriti Cultural Performance \u2014 JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_04.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 5,
      "title": "Sanskriti Cultural Performance \u2014 JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_05.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 6,
      "title": "Sanskriti Cultural Performance \u2014 JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_06.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 7,
      "title": "Sanskriti Cultural Performance \u2014 JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_07.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 8,
      "title": "Sanskriti Cultural Performance \u2014 JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_08.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 9,
      "title": "Sanskriti Cultural Performance \u2014 JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_09.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 10,
      "title": "TRAP India Concert Series \u2014 Sanskriti JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_10.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 11,
      "title": "TRAP India Concert Series \u2014 Sanskriti JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_11.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 12,
      "title": "TRAP India Concert Series \u2014 Sanskriti JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_12.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 13,
      "title": "TRAP India Concert Series \u2014 Sanskriti JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_13.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 14,
      "title": "TRAP India Concert Series \u2014 Sanskriti JU",
      "category": "College Events",
      "folderPath": "/assets/photography/college_events/",
      "image": "/assets/photography/college_events/college_event_14.webp",
      "desc": "Authentic college event photography click captured at Jadavpur University."
    },
    {
      "id": 15,
      "title": "Kolkata City Vibes & Street Series",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_01.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 16,
      "title": "Kolkata City Vibes & Street Series",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_02.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 17,
      "title": "Kolkata City Vibes & Street Series",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_03.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 18,
      "title": "Kolkata City Vibes & Street Series",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_04.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 19,
      "title": "Kolkata City Vibes & Street Series",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_05.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 20,
      "title": "Kolkata Frames \u2014 Urban Reflections",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_06.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 21,
      "title": "Kolkata Frames \u2014 Urban Reflections",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_07.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 22,
      "title": "Kolkata Frames \u2014 Urban Reflections",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_08.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 23,
      "title": "Digha Coast & Seascape Series",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_09.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 24,
      "title": "Digha Coast & Seascape Series",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_10.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 25,
      "title": "Orbit of Sparks \u2014 Light Painting",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_11.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 26,
      "title": "Orbit of Sparks \u2014 Light Painting",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_12.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 27,
      "title": "Orbit of Sparks \u2014 Light Painting",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_13.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    },
    {
      "id": 28,
      "title": "A Mother Love \u2014 Human Perspective",
      "category": "Personal Clicks",
      "folderPath": "/assets/photography/normal_photos/",
      "image": "/assets/photography/normal_photos/normal_photo_14.webp",
      "desc": "Authentic personal camera click \u2014 street, landscape & light painting photography."
    }
  ]
},

  education: {
    institution: "Jadavpur University",
    department: "Department of Chemical Engineering",
    degree: "Bachelor of Engineering in Chemical Engineering",
    period: "2023 – Present",
    address: "188, Raja S.C. Mallick Road, Jadavpur, Kolkata, West Bengal - 700032, India",
    image: "/assets/jadavpur_university.png"
  }
};
