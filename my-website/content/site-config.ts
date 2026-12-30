export type SocialLink = {
  label: string;
  href: string;
  text: string;
};

export type TechStack = {
  label: string;
  items: string;
  aside?: string;
};

export type HomeSection = {
  title: string;
  paragraphs: string[];
};

export type TechSection = {
  title: string;
  stacks: TechStack[];
};

export const site = {
  name: "Haben Gebrekidan",
  email: "habentek8@gmail.com",
  description:
    "Mechatronics engineer focused on robotic system integration and sim-to-real, with past experience in control, power electronics, and board-level hardware and software.",
  profileImage: {
    src: "/profile.jpeg",
    alt: "Professional portrait of Haben Gebrekidan",
  },
} as const;

export const socials: SocialLink[] = [
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=IenDW_IAAAAJ&hl=en",
    text: "Haben Gebrekidan",
  },
  {
    label: "GitHub",
    href: "https://github.com/HabenTek",
    text: "@HabenTek",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/haben-tekie-gebrekidan-844a7a208/",
    text: "haben-tekie-gebrekidan",
  },
  {
    label: "Email",
    href: "mailto:habentek8@gmail.com",
    text: "habentek8@gmail.com",
  },
];

export const heroLines = [
  {
    text: "mechatronics engineer",
    mutedBefore: "is a",
    mutedAfter: ",",
  },
  {
    text: "robotic system integration and sim-to-real",
    mutedBefore: "currently working in",
    mutedAfter: ",",
  },
  {
    text:
      "control systems and algorithms, power electronics, and board-level test, debug, and hardware–software systems",
    mutedBefore: "with past experience in",
    mutedAfter: ".",
  },
] as const;

export const homeSections: HomeSection[] = [
  {
    title: "Robotics",
    paragraphs: [
      "At PHALANX Alpha I lead transfer-mission software for bed-to-powered-wheelchair transfers, building ROS 2 Humble and Gazebo Fortress stacks with safety-critical state machines from simulation through bench and mannequin validation.",
      "At the MUSiiC Lab / LCSR at Johns Hopkins University, I develop ROS 2 autonomy for image-guided breast cancer surgery on an ARPA-H PSI program—UR5e control, stereo vision, 3D Slicer integration with Kitware, and simulation-to-hardware validation.",
      "Earlier work includes TurtleBot SLAM and navigation, URScript cooperative control, and Arduino-based motion control across full mechatronics integration.",
    ],
  },
  {
    title: "Control Systems",
    paragraphs: [
      "I work on closed-loop feedback, model predictive control, embedded control, and real-time software for physical systems — from power electronics and grid voltage control to industrial automation.",
      "My background includes HVAC and sensor data systems at Carrier, PCB and microcontroller work in manufacturing, and electromechanical design — with graduate training in power electronics, optimization, and control at Syracuse University and Johns Hopkins.",
      "I'm especially interested in roles that connect software, hardware, and operator-facing systems — including HMI development, supervisory control, tuning and commissioning, and reliable automation on real equipment.",
    ],
  },
  {
    title: "Software & AI",
    paragraphs: [
      "I develop the software layers that make complex systems usable and reliable — ROS 2 node architecture, safety-critical FSM autonomy, pytest-backed mission software, and Python tooling for logging, analysis, and deployment.",
      "My machine learning work spans surgical instrument and tissue tracking for navigation, plus benchmarking lightweight segmentation models for edge deployment in PyTorch.",
    ],
  },
];

export const interests =
  "Open to roles in control systems engineering, mechatronics, robotics, and automation.";

export const techSections: TechSection[] = [
  {
    title: "Robotics",
    stacks: [
      {
        label: "robot software",
        items:
          "ROS 1/2 • Gazebo Fortress • RViz • MoveIt • SLAM • localization • navigation • FSM autonomy • sim-to-real",
      },
      {
        label: "manipulation & platforms",
        items:
          "UR5e • URScript • TurtleBot4 • LiDAR • force/torque sensing • motion planning • embedded motion control",
        aside: "cooperative control, hand-guiding",
      },
      {
        label: "perception & integration",
        items:
          "OpenCV • 3D Slicer • stereo & fluorescence imaging • robot–camera synchronization • multi-node ROS 2 integration • hardware validation",
      },
    ],
  },
  {
    title: "Control Systems",
    stacks: [
      {
        label: "control theory & tuning",
        items:
          "closed-loop feedback • MPC • PID tuning • impedance & admittance control • QP • system identification",
      },
      {
        label: "industrial & operator systems",
        items:
          "HMI • supervisory control • commissioning • sensor integration • data acquisition • HVAC control systems",
      },
      {
        label: "embedded & power hardware",
        items:
          "microcontrollers • PCB bring-up • power electronics • electromechanical systems • Arduino • Raspberry Pi",
      },
    ],
  },
  {
    title: "Software & AI",
    stacks: [
      {
        label: "programming",
        items: "C++ • Python • MATLAB • Linux • Git",
      },
      {
        label: "machine learning",
        items:
          "PyTorch • CNNs • Transformer-based models • segmentation • benchmarking • Dice and IoU metrics",
        aside: "edge deployment, model evaluation",
      },
      {
        label: "engineering tools",
        items: "JupyterLab • SolidWorks • Altium Designer • experiment logging • reproducible workflows",
      },
    ],
  },
];

export const leetcode = {
  username: "",
  showStats: false,
} as const;

export const projectsIntro = {
  heading: "Research & Engineering Projects",
  paragraphs: [
    "Research and engineering work in medical robotics, surgical planning, perception, and control — from ROS 2 surgical workflows to machine learning segmentation and grid voltage control.",
    "Several projects have led to conference papers, technical articles, and live ARPA-H demonstrations.",
  ],
  contactSubject: "Research and Projects",
};

export const navLinks = [
  { label: "projects", href: "/projects" },
  { label: "reading", href: "/reading" },
  { label: "resume", href: "/resume" },
] as const;

export const pageTitles: Record<string, string> = {
  "/projects": "Projects",
  "/reading": "Reading",
  "/resume": "Resume",
};

export function pageTitle(suffix: string) {
  return `${site.name} – ${suffix}`;
}
