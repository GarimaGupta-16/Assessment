import { Project, Blog, Milestone, Club, Certificate, Testimonial } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'hydroponics',
    title: 'Smart Hydroponics Monitor',
    category: 'Coding & Science',
    description: 'An IoT-based plant monitoring system that uses sensors to automate nutrient delivery and light cycles.',
    tags: ['IoT', 'Arduino', 'React', 'C++', 'Automation'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    longDescription: 'This project is a fully-automated, self-watering, and nutrient-regulating mini farm. It reads vital statistics like liquid level, pH indicator, nutrient parts-per-million (PPM), humidity, ambient heat, and light strength, and displays them via a responsive React web dashboard. Under the hood, an ESP32 microchip drives relays to control growth lighting, water aeration, and dosing pumps. It runs on a PID scheduling algorithm to maintain optimal growing zones for various greens.',
    simulatorType: 'hydroponics'
  },
  {
    id: 'algoviz',
    title: 'AlgoViz: Algorithm Visualizer',
    category: 'Web',
    description: 'A fully interactive tool for real-time sorting and pathfinding visual representation of technical computer science structures.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Algorithms'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    longDescription: 'AlgoViz is built to explain how sorting techniques (Bubble, Quick, Merge, Selection) and searching coordinates function visually. Over the years of tutoring coding to my junior fellows, I noticed abstract structures are hard to grasp without feedback. This browser-based tool allows tweaking step pacing, dataset volume, and comparison models. It visualizes array indices undergoing comparison and swap mutations with smooth animated color changes.',
    simulatorType: 'algoviz'
  },
  {
    id: 'spacetime',
    title: 'Space-Time Distortion Simulator',
    category: 'Science',
    description: 'A mathematical 2D/3D physics sandbox depicting gravity wells, spacetime fabric stretching, and orbital paths.',
    tags: ['Canvas API', 'Physics', 'Astrophysics', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1200&q=80',
    longDescription: 'Inspired by Einstein’s general theory of relativity, this simulator models how massive celestial bodies warp the structural coordinate fabric of space-time. Created on canvas, users can place black holes, neutron stars, or custom mass spheres with click gestures and adjust global factors such as elastic stretch, orbital speed, friction, and gravity coefficients. A dynamically deformed grid map illustrates gravitational potential, and users can launch lightweight orbital satellites to test Lagrange points, escape velocities, and orbital decay particles.',
    simulatorType: 'spacetime'
  }
];

export const BLOGS: Blog[] = [
  {
    id: 'python-8th-grade',
    title: 'Why 8th Grade is the Best Time to Start Python',
    date: 'June 10, 2026',
    readTime: '5 min read',
    category: 'Computer Science',
    summary: 'Exploring how logic and school math perfectly align with programming concepts, algebra, variables, and procedural logic.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYaFKIxypYUFApMETPzveCCu15T2U9-sROFEb_XgfzCdjomniJSlLBm53WdmtlPzEm3GS_Lm-sgpTyVKgH-9V8oRlGMJY9iGYh3LtSQLkfTlCdFy3Uq3EV_ywW1UfYL7igOE6B8u07Rsl8xYHwfivS-bNDVWufNzrbYo5Wo6_Kv5lrkUFHrRxaGXyAV-HTVygW4KuBzqpN_UqQuMzE2qvrttOoamj77JKiH2PLdTGBs2yt0rAzfuzHAD1WKbgnsSlVzh8vSxjLHZxC',
    content: `When I first stepped into 8th grade, I noticed a striking parallel between algebraic variables ($x, y, z$) and Python declarations. In algebra, we solve for variables; in Python, we declare variables to express logical workflows. This synergy turns high school mathematics from a passive drill into a supercharged toolbox of programmatic capability.

### 1. Variables and Functions: The Twin Concepts
In school, we write $f(x) = 2x + 52$. In Python, we define a structured function:
\`\`\`python
def f(x):
    return 2 * x + 52
\`\`\`
Defining functions allows us to dry check our homework, plot linear and polynomial graphs, and test hypotheses. It bridges the gap between theoretical calculations and visual output.

### 2. Geometry & Loop Mutations
For loops and lists make perfect sense when plotting coordinate shapes. Translating rotating squares, scaling triangles, and matrix translations to nested loops makes school geometry intuitive and highly interactive.

### 3. Finding Answers
Writing programs to compute prime factorizations, locate greatest common divisors (GCD), or run Pythagorean computations is the ultimate review for terminal exams. Writing code is teaching code; and teaching is the most supreme form of mastery.`
  },
  {
    id: 'mars-vs-venus',
    title: 'Mars vs Venus: Where should we go first?',
    date: 'May 18, 2026',
    readTime: '7 min read',
    category: 'Astrophysics',
    summary: 'A deep dive into atmospheric pressure, toxic gas concentration, temperature gradients, and the challenges of interstellar colonization.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGTb-Y3WoOK9mRTJ1M4XyoSWBXHtDmoe06Y-Lt9vqnKdjS5Hg5b5ZXaLeixghPVrGcrWnC6hu6vgf47_AmhqRBWF9sRXNt-iy4ZkZ0GRJyoIZHydeYjIEB_HLH3lGANs84xkd-pdPAY2soZY_Ei5nPeW-0_zk1m7ZU1sQ0tnQw-YArdlt2Vi3JiSjGBsHXUz376YqTB4nNNgOSBYnw1zWgVUDG7I90onh20LzuJnFHeIQcIKFrWDwlSE0knQ1LXO5WH5tWLc_4jw3H',
    content: `When thinking about terraforming and interstellar exploration, the public eye almost exclusively turns to Mars. However, our closest galactic sister is actually Venus. Let’s evaluate the hostile environments of both targets to understand where humanity should establish its next footprint.

| Atmospheric Criteria | Mars | Venus |
|---|---|---|
| Average Temperature | -62°C | 465°C |
| Surface Pressure | 0.006 atm (Very Low) | 92 atm (Crushing) |
| Carbon Dioxide | 95.3% | 96.5% |
| Solar Proximity | Farther (half solar flux) | Closer (double solar flux) |

### The Martian Dilemma: A Frozen Desert
Mars has almost zero atmosphere, leading to exposure to cosmic radiation. Low atmospheric density makes landing heavy payload shuttles incredibly complex due to insufficient aerodynamic lift. However, Mars offers soil containing frozen water reserves and benign radiation schedules compared to the dense sulfuric acid rains on Venus.

### The Venusian Surprise: Floating City-States?
While the scorching, lead-melting surface of Venus is utterly non-viable, a fascinating sweet spot exists 50 kilometers in the upper sky. Here, the temperature ranges between 0°C and 50°C, and the air density matches exactly 1 atm of pressure. Humans could theoretically survive in floating aerostats (gondola laboratories) supported by standard breathing gas mixture, since nitrogen-oxygen is a lifting gas in Venus' carbon dioxide heavy sky!

### Conclusion
For ground-based mining, geological structures, and eventual soil-based domes, Mars is our most approachable option. But for atmospheric data-mining, stellar solar absorption energy, and aerial habitats, Venus is a hidden jewel that deserves significant engineering focus.`
  },
  {
    id: 'prime-beauty',
    title: 'The Beauty of Prime Numbers',
    date: 'April 02, 2026',
    readTime: '6 min read',
    category: 'Mathematics',
    summary: 'How simple, indivisible patterns in numbers define modern cryptography, modular mathematics, and the security of the entire internet.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCJcMtkRUF3Vk44tYpHEMHq57S4mAKoWdRyX2LDbopfe8aOCIl8Oanzi6G4cWkEN1DYG0uBGP3g3yfZ2ujUI3fzbTrr-lQqITA7xHvpqGduVYvnQhsZMdo0ULkgb5sb86fibQW0mUnx8ii1z42W_lgFWLAbcupHgTvTOtPjhE_xqCsKzWfhrll73WCTfp_LpeVH0SGKTwBQVRV_kewuCj7cDDw-1BYjrbo9fCdzIMZ0V30YvrpPcDhtFJBz8J__LW3rppZfO-6c79H',
    content: `Prime numbers—values greater than 1 divisible only by 1 and themselves—have fascinated mathematicians from Euclid to Ramanujan. They are the chemical atoms of mathematics, the foundation upon which all positive compound integers are built. 

### 1. The Fundamental Theorem of Arithmetic
Every positive integer can be represented as a unique product of prime numbers. For instance, $120 = 2^3 \\times 3 \\times 5$. This beautiful rule shows that integers carry an underlying genetic sequence of prime coefficients.

### 2. Guarding the Web: RSA Cryptography
Primes are not just abstract toys; they actively secure standard HTTP endpoints, financial channels, and credit card gateways. RSA security works on a simple asymmetry: multiplying two enormous prime numbers ($P_1$ and $P_2$) to get a composite modulus ($N$) is computationally trivial. But factoring $N$ to find $P_1$ and $P_2$ takes standard supercomputing networks thousands of years.

### 3. The Infinite Hunt
There is no "greatest" prime, a truth proven elegantly by Euclid. As we explore further into the trillion-digit spectrum, primes become scarcer, yet they never stop appearing. Discovering Mersenne primes ($2^p - 1$) pushes the boundary of modern computer architecture, serving as high-performance benchmarks for processing hardware.`
  }
];

export const MILESTONES: Milestone[] = [
  {
    id: 'm1',
    title: 'National Science Olympiad',
    badge: 'Gold Medal',
    badgeType: 'gold',
    description: 'Secured Rank 1 in the district-level science competition with a self-designed solar-powered drip irrigation system.'
  },
  {
    id: 'm2',
    title: 'Inter-School Coding Hackathon',
    badge: 'Silver Badge',
    badgeType: 'silver',
    description: 'Developed an automated classroom attendance system utilizing RFID scanner technology and a custom Python GUI/SQLite database.'
  },
  {
    id: 'm3',
    title: 'Annual Math Symposium',
    badge: 'Bronze Distinction',
    badgeType: 'bronze',
    description: 'Awarded top research award for original research paper submission explaining “The Geometric Shapes and Physics of Gravity-Assist Slingshot Paths”.'
  }
];

export const CLUBS: Club[] = [
  {
    id: 'c1',
    title: 'Robotics Club',
    role: 'President & Lead Programmer',
    icon: 'Bot',
    description: 'Coordinate design team sprints, construct custom autonomous chassis, program PID sensor feedback controllers in C++.'
  },
  {
    id: 'c2',
    title: 'Debate Society',
    role: 'Active Member, Tech Policy Lead',
    icon: 'Mic',
    description: 'Analyze emerging ethics in space exploration, generative artificial intelligence compliance, and global telecom policy debates.'
  },
  {
    id: 'c3',
    title: 'Coding Council',
    role: 'Founder of "Build-A-Byte" Initiative',
    icon: 'Code',
    description: 'Deliver weekly Scratch & Python workshops to grade 5-7 peers, boosting technical curiosity in primary education.'
  },
  {
    id: 'c4',
    title: 'Sports Committee',
    role: 'Varsity Basketball Point Guard',
    icon: 'Basketball',
    description: 'Synthesize playmaker court vision, coordinate defensive drills, and represent school in state school tournaments.'
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'cert1',
    title: 'SOF Science Silver',
    category: 'academic',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2ed4q7X1QbHHZchoxmRaYf6HMMACDg33Y9SWRfZhFhCYcTcWl2KQBM2eR5HRgE5DnaDlpKmcFczOEgAIx4hiOpofznWBFynRhDzlHTjFBK_BvAu2EtZo0QW4Rm6VGS-zhCUjRdnlVPktkG_j-LQCT-Jqp_uAlm1QX5Li0L1NqCxQT9hbmPnYO39DvvwkPAtaUWw8qzjrHXLXdi05i0sfniHyE4i5jyu5pPLcSbpbTtkB1IyNdDRBMrmwbXvJmYInPJAzZ-VaxdXLr',
    date: 'Dec 2025',
    issuer: 'Science Olympiad Foundation',
    certId: 'SOF-SCI-2025-AG892',
    description: 'Awarded for outstanding problem-solving and deep understanding of principles across mechanics, chemical solutions, and cellular bio-indicators.'
  },
  {
    id: 'cert2',
    title: 'School Leader Award',
    category: 'participation',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6cqKclLJ2Cnv5688NLTiIVmy1xgbS4lDBh9rnFz-GOTaKO4PV0b6jh3x-hsrWfCQyPiJuBS0_k2Wp99ixxmX2bp3esKIHV3eD-LNlGSwTHzstBN6Uu5N5rP6bnb9fy6NdVjy1mN5P1Xw5c4MZbLoJ34NoZx3q-7tPyyeGA_xLJRPaBoGznISGD3kiK5rQOAvpcRrj55yGCpqip-thfIOWPj2jR_7CtaNPiDsFQk9LP7Q1sLe1MNrK95kXBXduOjBqTu_kH3dPFkkp',
    date: 'Mar 2026',
    issuer: 'Sunrise School Administration',
    certId: 'SSL-2026-N009',
    description: 'Recognized for excellent academic integrity, peer stewardship, coordinating cross-grade science fairs, and general peer support frameworks.'
  },
  {
    id: 'cert3',
    title: 'Adv. Python Completion',
    category: 'academic',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkTQdl3leFyKxzYzKk7GZBS6WF6JwKQ22jXpOSIocpDs3hSeP64Pa75SuJkoNcAxq1m5vyRSIM486VVfucpq5HTf5jFFDaWxEk9YuZb3Qizh2VJb35fV9xXinP9V4n_Ym60A0Kk8iq46IqtXy5w31fze6lvy4vswpGHtxou9c1MGW7NrMTYoddBAA0mpXE1rtgI1j0Ierc1HBfBg8tr1N9_Sya1W-D5kNTq_ZZxxXvGkH-J8d9nE0KLdoAfRQewZZTpefjFJwtgR-X',
    date: 'Jan 2026',
    issuer: 'Inter-Varsity Academic Council',
    certId: 'IVAC-PY-ADV-9923',
    description: 'Validated expert competency in Object-Oriented Programming (OOP) in Python, file serialization, HTTP API fetching, and simple GUI rendering via Tkinter.'
  },
  {
    id: 'cert4',
    title: 'Innovation Fair 2023',
    category: 'competition',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZTtBpojT8NV3xuZsqd1g9d0c9cW4CFmRjVCOVdXTn1PO2J_mB3tqvPYFF_18QC7Ek2W5wCSg-Cl24OY-SnFc9zMDifcQXhDVt5rn2c1g-eUmtRgZcCfHiX07ZEbNwhEtEOo6PQAQwGea30fRIgI0gCkSzcab8aOKoCcUE_DJ9S2iqe5KvZqzzAmI78KPtouzex1-iAfDyciFTL5NMvRyCOwsALnO33iSx4vx63bREU3ThMDwwmzZxu6R3IHcCgOwxvQhZnr-_QmYE',
    date: 'Nov 2023',
    issuer: 'Regional Science & Technology Syndicate',
    certId: 'RSTS-INNOV-23-412',
    description: 'Conferred for the "Eco-Flow Sensor Grid" model designed to measure urban drainage efficiency and raise automated signals for overflows.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: "Aarav's dedication to both his studies and the robotics club is exceptional. He has a rare ability to translate complex theoretical equations into live working prototypes and clean firmware.",
    author: 'Mr. Mahesh Kapoor',
    role: 'Science Department Head, Sunrise School',
    initials: 'MK',
    colorTheme: 'blue'
  },
  {
    id: 't2',
    quote: "Technically sound and an incredible team collaborator. Aarav's coding workshops have inspired dozens of younger students to explore computer science and space engineering with genuine excitement.",
    author: 'Ms. Shreya Verma',
    role: 'Computer Science Mentor & Industry Advisor',
    initials: 'SV',
    colorTheme: 'gold'
  }
];
