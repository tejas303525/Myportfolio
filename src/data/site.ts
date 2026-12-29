// Everything the site says about you lives here.

export const site = {
  name: "Tejas Kumar",
  url: "https://tejas303525.netlify.app",
  email: "tejas303525@gmail.com",
  resume:
    "https://drive.google.com/file/d/1fLZA2tzwibygAVHgQUp3lITr5GDerKBm/view?usp=sharing",
  github: "https://github.com/tejas303525",
  statement:
    "I build business software, keep networks running and break things to learn how they work.",
  intro:
    "IT Operations Manager at Asia Petrochemicals and full-stack developer, with a BTech in Information Technology and a cybersecurity certification from ISC2.",
  description:
    "Portfolio of Tejas Kumar: IT Operations Manager at Asia Petrochemicals and full-stack developer working across business software, networking, cybersecurity and AI."
};

export const socials = [
  {name: "GitHub", url: site.github},
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/tejas-kumar-8a110a185/"
  },
  {name: "Medium", url: "https://medium.com/@tejas303525"},
  {name: "Facebook", url: "https://www.facebook.com/tejas.kumar.14019"}
];

export const nav = [
  {name: "Work", href: "#work"},
  {name: "Skills", href: "#skills"},
  {name: "Experience", href: "#experience"},
  {name: "Certifications", href: "#achievements"},
  {name: "Writing", href: "#blogs"},
  {name: "Contact", href: "#contact"}
];

export const operations = {
  title: "Operations software",
  summary:
    "APC Operations, the system I built for Asia Petrochemicals on Frappe and ERPNext. It carries an order from the job order through stock, production, transport, quality checks and loading until the truck leaves the gate.",
  stack: "Python, JavaScript, Frappe, ERPNext, MariaDB",
  // Every name and number in these screens is invented.
  screens: [
    {
      name: "Job orders",
      image: "/img/apc-jobs.webp",
      text: "The hub every department works from. The delivery terms on an order decide whether it needs a truck, a vessel or neither, and the right bookings are created from it."
    },
    {
      name: "Stock",
      image: "/img/apc-stock.webp",
      text: "Submitting a job order reserves stock from the oldest batches first. Sales can see what is free, what is held and which order each batch is held for."
    },
    {
      name: "Production",
      image: "/img/apc-production.webp",
      text: "When stock falls short, a production requirement is raised. Filling jobs are planned on a calendar against the daily capacity for each product group."
    },
    {
      name: "Shipping",
      image: "/img/apc-shipping.webp",
      text: "Vessel bookings, container releases and cut-off dates sit in queues, with overdue and due-today work marked and reminders sent before a deadline."
    },
    {
      name: "Loading bay",
      image: "/img/apc-loading.webp",
      text: "Security checks the truck and driver, then quality control clears the batch. The delivery note is issued only after that, with weights and batches recorded."
    }
  ],
  beyond:
    "It also produces delivery orders, certificates of analysis, invoices and gate passes as print-ready documents, and works alongside Zoho Books, which keeps the accounts."
};

export const salesApp = {
  title: "Field sales app",
  status: "Ongoing",
  summary:
    "A companion to the operations software for salespeople who spend the day with customers. It is built on the same ERPNext system, so customers and products are never entered twice.",
  stack: "Python, Frappe, ERPNext",
  parts: [
    {
      name: "Customer visits",
      text: "Plan a visit, check in on location, then record the outcome and the next follow-up."
    },
    {
      name: "Product documents",
      text: "Find a product by segment and send its technical or safety data sheet by email or WhatsApp. Links expire and can be withdrawn."
    },
    {
      name: "Management view",
      text: "See planned, completed and missed visits, and which customers are due a call."
    }
  ]
};

export const websites = [
  {
    name: "Asia Petrochemicals",
    address: "asia-petrochem.com",
    image: "/img/site-asia.webp",
    text: "The company website for a petrochemical manufacturer and trader. I maintain it with another developer.",
    points: [
      "Split the trading range into its own product pages, with data sheets and brochures to download.",
      "Reworked the look around the company blue, and added a chat widget and a sales team page.",
      "Set up the careers form and made the site's videos lighter to load."
    ],
    stack: "React, Vite, Tailwind CSS, Framer Motion"
  },
  {
    name: "Dora Infotech",
    address: "dorainfotech.com",
    image: "/img/site-dora.webp",
    text: "The website of a Dubai IT services company, made while I worked there as a support engineer.",
    points: [
      "Separate pages for office IT setup, telephone systems, structured cabling, printing, VPN and firewalls.",
      "Vintage computers in the opening slides are live 3D models.",
      "Quote requests, a company profile to download and a blog that links to my own articles."
    ],
    stack: "HTML, Bootstrap, JavaScript, PHP"
  },
  {
    name: "Roy Kumar",
    address: "roykumar.netlify.app",
    image: "/img/site-roy.webp",
    text: "A personal portfolio for a media producer and entrepreneur with several businesses to explain.",
    points: [
      "Brings film and animation, investments, VR, marketing, consulting and trade together in one place.",
      "Education, experience, projects and contact each have a page of their own.",
      "An illustration for each field, so visitors can find the right one quickly."
    ],
    stack: "React, Netlify"
  }
];

export const builds = [
  {
    name: "Quotation generator",
    text: "Create, track and approve quotes, then export them as PDFs. Tax and validity are handled, and everything stays in the browser.",
    stack: "React, Tailwind CSS, jsPDF",
    url: `${site.github}/QuotationGenerator`
  },
  {
    name: "Ascend",
    text: "Turns daily tasks into ranked quests with XP, stats and rewards. It works offline and keeps your data on your phone.",
    stack: "Offline web app",
    url: "https://tejas303525.github.io/SoloLevelling/"
  },
  {
    name: "RAG API",
    text: "Ask questions about stored profiles. ChromaDB finds the closest passages and a local model answers from them.",
    stack: "Python, FastAPI, ChromaDB, Ollama",
    url: `${site.github}/RAG-API`
  },
  {
    name: "Church management system",
    text: "Record keeping for a church, packaged with Docker so it installs on an ordinary Windows PC.",
    stack: "React, Python, Docker",
    url: `${site.github}/CMS`
  },
  {
    name: "ARP spoofing demo",
    text: "Shows how the ARP protocol can be abused for a man-in-the-middle attack, built to study the defence.",
    stack: "Python, Scapy",
    url: `${site.github}/arp-noobie`
  },
  {
    name: "Linux setup script",
    text: "Updates a fresh Ubuntu machine and installs the tools and firewall I want on it.",
    stack: "Bash",
    url: `${site.github}/Basic_linux_tools`
  }
];

export const skills = [
  {
    name: "IT support and networking",
    text: "Running firewalls, networks and Windows and Linux systems, and finding out why something has stopped working.",
    tools:
      "Windows, Linux, Microsoft Intune, FortiGate, SonicWall, IPsec and SSL VPN, TCP/IP, DNS, DHCP, Yeastar PBX, Bash"
  },
  {
    name: "Web development",
    text: "Full-stack applications for real operations, from the database to the screen people use every day.",
    tools:
      "JavaScript, React, Node.js, Express, FastAPI, Frappe, ERPNext, Tailwind CSS, MongoDB, SQL, Blazor, Docker"
  },
  {
    name: "Cybersecurity",
    text: "Threat research and binary exploitation at university, third place in a capture-the-flag competition, and write-ups of what I solve.",
    tools: "Wireshark, Burp Suite, GDB, Scapy, Nmap, Netcat"
  },
  {
    name: "AI and automation",
    text: "Tools that answer from your own data and run on your own machine where they can.",
    tools:
      "Python, Selenium, retrieval-augmented generation, Ollama, ChromaDB, MediaPipe"
  }
];

type Milestone = {
  when: string;
  what: string;
  where: string;
  logo: string;
  text: string;
  points?: string[];
};

export const timeline: Milestone[] = [
  {
    when: "September 2025 to present",
    what: "IT Operations Manager",
    where: "Asia Petrochemicals",
    logo: "/img/asia.png",
    text: "Run IT operations for a petrochemical manufacturer and trader with branches in Dubai, Ras Al Khaimah and Hamriyah.",
    points: [
      "Look after user accounts, licences and access, from the day someone joins to the day they leave.",
      "Handle IT purchasing, vendor renewals and the asset register.",
      "Manage the firewalls and the VPN tunnels that connect the branches.",
      "Built and maintain APC Operations, a Frappe/ERPNext application for production, shipping and quality.",
      "Developing a field sales app on the same system. This is ongoing.",
      "Wrote an IT manual so staff can solve routine problems themselves.",
      "Maintain and extend the company website with another developer."
    ]
  },
  {
    when: "July 2024 to August 2025",
    what: "IT Support Engineer",
    where: "Dora Infotech",
    logo: "/img/dora.png",
    text: "Installed, supported and repaired client hardware and software across Windows and Linux, with regular updates, patching and backups. Also built the company website."
  },
  {
    when: "February to May 2023",
    what: "Web development intern",
    where: "Commnet System Consultancy, Dubai",
    logo: "/img/commnet.webp",
    text: "Built and API-tested a task management web app with React, Node.js, Express and MongoDB, including sign-in and employee roles."
  },
  {
    when: "January 2022",
    what: "Cybersecurity research assistant",
    where: "SASTRA Deemed University",
    logo: "/img/sastra.png",
    text: "Researched advanced persistent threats: how attackers gain access, move through a network and stay hidden. Analyzed traffic and systems for signs of compromise with Wireshark, Burp Suite and GDB."
  },
  {
    when: "2019 to 2023",
    what: "BTech, Information Technology",
    where: "SASTRA Deemed University",
    logo: "/img/sastra.png",
    text: "Member of the university's cybersecurity team, working on binary exploitation. Ran workshops with the Developer Student Club."
  },
  {
    when: "2007 to 2019",
    what: "High school",
    where: "Indian School, Ras Al Khaimah",
    logo: "/img/indianschool.png",
    text: "Physics, computer science and maths, with clubs and volunteering alongside."
  }
];

type Certificate = {
  name: string;
  issuer: string;
  logo?: string;
  links: {name: string; url: string}[];
};

export const certificates: Certificate[] = [
  {
    name: "Certified in Cybersecurity (CC)",
    issuer: "ISC2",
    logo: "/img/cc.webp",
    links: [
      {
        name: "Certificate",
        url: "https://drive.google.com/file/d/1nmrXy1UvsZ_qsih9-1bHraXwfNkNodPi/view?usp=sharing"
      },
      {
        name: "Badge",
        url: "https://www.credly.com/badges/a25f9bee-4e72-44f8-8228-f2ea3dc7a747/public_url"
      }
    ]
  },
  {
    name: "NSE 3 Network Security Associate",
    issuer: "Fortinet",
    logo: "/img/NSE.webp",
    links: [] // the old Google Drive link is dead; add a new one here
  },
  {
    name: "Network Security and Database Vulnerabilities",
    issuer: "IBM, Coursera",
    logo: "/img/net.webp",
    links: [
      {
        name: "Certificate",
        url: "https://coursera.org/share/228e550597fc99e887a7533ffdbc1a33"
      },
      {
        name: "Badge",
        url: "https://www.credly.com/badges/96c37ff2-84ad-44dc-aed3-284ed060f85b/public_url"
      }
    ]
  },
  {
    name: "Cybersecurity Roles, Processes and Operating System Security",
    issuer: "IBM, Coursera",
    logo: "/img/cyberrole.webp",
    links: [
      {
        name: "Certificate",
        url: "https://coursera.org/share/421cf9afc92a55d8c7c480f9a754e4f1"
      },
      {
        name: "Badge",
        url: "https://www.credly.com/badges/18b5ed2f-f9ab-432e-888d-2de2142ae8ab/public_url"
      }
    ]
  },
  {
    name: "Information Security 5: Secure System",
    issuer: "NPTEL",
    logo: "/img/nptel.webp",
    links: [] // the old Google Drive link is dead; add a new one here
  },
  {
    name: "Web Application Security Testing with Burp Suite",
    issuer: "Coursera",
    logo: "/img/bp.webp",
    links: []
  },
  {
    name: "CCNA (in progress)",
    issuer: "Cisco",
    links: []
  },
  {
    name: "Engineering Virtual Program",
    issuer: "Goldman Sachs",
    links: []
  },
  {
    name: "Python Programming Essentials",
    issuer: "Rice University, Coursera",
    logo: "/img/python.png",
    links: [
      {
        name: "Certificate",
        url: "https://coursera.org/share/12967b5900e3ec11c1eb0a38fc2f6755"
      }
    ]
  }
];
