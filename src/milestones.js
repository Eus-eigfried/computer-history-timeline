const MILESTONES = [
  { title: "Difference Engine (1822)",
    image: "./images/difference_engine.jpg",
    description: "Designed by Charles Babbage, the Difference Engine was an early mechanical calculator built to automatically compute mathematical tables. It replaced error-prone manual calculations done by humans.",
    impact: "Although not fully completed in Babbage’s time, the Difference Engine laid the conceptual foundation for automated computing. It introduced the idea of a machine performing repetitive calculations with accuracy, inspiring later designs of programmable computers.",
    reference: "https://www.britannica.com/technology/Difference-Engine"
  },
  { title: "Differential Analyzer (1930s)",
    image: "./images/differential_analyzer.jpg",
    description: "Built by Vannevar Bush and his team, the Differential Analyzer was an electromechanical analog computer used to solve differential equations. It replaced slow manual methods for scientific and engineering problems.",
    impact: "The machine demonstrated how automation could speed up complex problem-solving, performing calculations in hours that once took weeks. It advanced engineering, physics, and military research, bridging the gap between mechanical calculators and electronic computers.",
    reference: "https://www.britannica.com/technology/differential-analyzer"
  },
  { title: "Atanasoff-Berry Computer (1942)",
    image: "./images/abc.jpg",
    description: "The Atanasoff–Berry Computer (ABC) was the first electronic digital computer. Built by John Atanasoff and Clifford Berry, it used binary representation and electronic switching elements. It replaced mechanical computation with a system that could perform logical operations electronically.",
    impact: "The ABC pioneered binary computation, separation of memory and processing, and electronic switching. Although not programmable, it established principles later adopted in modern computers. This milestone is credited as a critical step toward the fully functional electronic computers of the 1940s.",
    reference: "https://www.britannica.com/technology/Atanasoff-Berry-Computer"
  },
  { title: "ENIAC (1945)",
    image: "./images/eniac.png",
    description: "The Electronic Numerical Integrator and Computer was the first general-purpose, fully electronic digital computer. It replaced electromechanical devices like the Harvard Mark I and manual calculations.",
    impact: "ENIAC could perform thousands of operations per second, a massive leap compared to mechanical calculators. It proved the feasibility of high-speed digital computing, influencing both military and scientific research. Its design also inspired the shift toward stored-program computers.",
    reference: "https://www.britannica.com/technology/ENIAC"
  },
  { title: "Transistor (1947)",
    image: "./images/transistor.jpg",
    description: "The transistor, invented at Bell Labs, replaced bulky and fragile vacuum tubes in computers. It was smaller, faster, more reliable, and consumed less power.",
    impact: "Transistors made computers more compact, affordable, and energy-efficient, enabling widespread adoption. They drastically improved processing speed and reliability, opening the door to second-generation computers and ultimately to portable electronics.",
    reference: "https://www.britannica.com/technology/transistor"
  },
  { title: "Integrated Circuit (1958)",
    image: "./images/ic.jpg",
    description: "The integrated circuit, developed by Jack Kilby and Robert Noyce, combined multiple transistors and electronic components onto a single chip. It replaced systems built from individual transistors and wiring.",
    impact: "ICs greatly reduced the size and cost of computers while boosting processing power. They allowed mass production of reliable hardware, accelerating innovation and leading directly to microprocessors and modern computing devices.",
    reference: "https://www.britannica.com/technology/integrated-circuit"
  },
  { title: "Microprocessor (1971)",
    image: "./images/microprocessor.jpg",
    description: "Intel introduced the first commercial microprocessor, the Intel 4004, which placed the CPU’s functions onto a single chip. It replaced larger, multi-chip processor designs.",
    impact: "Microprocessors revolutionized computing by enabling personal computers, calculators, and embedded systems. They drastically lowered costs while increasing computing power. This innovation laid the foundation for consumer electronics, PCs, and mobile devices.",
    reference: "https://www.britannica.com/technology/microprocessor"
  },
  { title: "Personal Computer (1970s–1980s)",
    image: "./images/ibm.jpg",
    description: "Early personal computers like the Apple II (1977) and IBM PC (1981) brought computing to homes and small businesses. They replaced reliance on large mainframes and minicomputers.",
    impact: "PCs democratized access to computing, enabling individuals to perform word processing, spreadsheets, and programming at home or in offices. They accelerated the software industry’s growth and shaped the digital economy.",
    reference: "https://www.britannica.com/technology/personal-computer"
  },
  { title: "Internet (1983)",
    image: "./images/internet.png",
    description: "The transition of ARPANET to the TCP/IP protocol marked the beginning of the modern Internet. This allowed diverse computer networks to connect and communicate reliably. The Internet replaced isolated networks with a global infrastructure.",
    impact: "The Internet changed how people access and share information, enabling real-time global communication. It created opportunities for email, file sharing, and later the World Wide Web. This milestone transformed industries, economies, and daily life, making interconnected computing the norm.",
    reference: "https://www.britannica.com/topic/Internet"
  },
  { title: "Graphical User Interface (1984)",
    image: "./images/gui.jpg",
    description: "Popularized by the Apple Macintosh, the GUI introduced visual icons, windows, and mouse control, replacing command-line interfaces.",
    impact: "GUIs made computers easier for non-experts to use, broadening adoption beyond technical fields. This improved productivity and accessibility, setting the standard for modern operating systems like Windows, macOS, and Linux desktops.",
    reference: "https://www.britannica.com/technology/graphical-user-interface"
  },
  { title: "World Wide Web (1991)",
    image: "./images/www.jpg",
    description: "Created by Tim Berners-Lee, the World Wide Web linked documents and resources over the internet using HTTP and HTML. It replaced earlier text-based networking systems like ARPANET interfaces.",
    impact: "The web transformed computing into a global communication and information-sharing platform. It connected millions of computers, enabled e-commerce, and sparked the digital revolution, making the internet essential for work, education, and daily life.",
    reference: "https://www.britannica.com/topic/World-Wide-Web"
  },
  { title: "Cloud Computing (2006)",
    image: "./images/cloud.png",
    description: "Cloud computing delivers computing resources like storage, servers, and applications over the internet. It replaced reliance on local hardware and software installations.",
    impact: "Cloud computing provided scalability, flexibility, and cost efficiency. It transformed business models by enabling services like streaming, SaaS, and global collaboration, fueling the digital economy.",
    reference: "https://www.britannica.com/technology/cloud-computing"
  },
  { title: "Smartphones (2007)",
    image: "./images/smartphone.jpg",
    description: "Apple’s iPhone integrated computing, internet access, and communication into a handheld device. It replaced the separation of cell phones, PDAs, and portable computers.",
    impact: "Smartphones put powerful computing into billions of hands worldwide. They shifted software development toward mobile platforms, accelerated social media growth, and transformed industries from entertainment to finance, making computing always accessible.",
    reference: "https://www.britannica.com/technology/smartphone"
  },
  { title: "Artificial Intelligence & Machine Learning (2010s)",
    image: "./images/ai.jpg",
    description: "AI and ML technologies allow computers to learn from data, recognize patterns, and make predictions. They replaced rigid, rule-based programming approaches.",
    impact: "AI/ML revolutionized industries by enabling automation, natural language processing, image recognition, and predictive analytics. They powered breakthroughs like voice assistants, recommendation systems, and autonomous vehicles, making computing adaptive and intelligent.",
    reference: "https://www.britannica.com/technology/artificial-intelligence"
  }
];

export default MILESTONES;