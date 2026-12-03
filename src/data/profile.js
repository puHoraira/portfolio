// All site content lives here. Update this file to change what the site shows.

export const profile = {
  name: 'Md. Abu Horaira',
  shortName: 'Abu Horaira',
  role: 'CSE undergraduate, University of Dhaka',
  tagline:
    'I build drones and research on-device AI that flies them, alongside full-stack software.',
  intro: [
    'I am a final-year Computer Science & Engineering student at the University of Dhaka. Most of my work sits between two areas: autonomous drones with AI that runs on small edge hardware, and practical software for real organisations.',
    'Right now I am working on my undergraduate thesis on an agentic AI framework that lets a drone carry out missions from natural-language commands, fully on-device. I am a founding member of URAN (UAV Research and Autonomous Navigation), the research group of Dr. Mosaddek Hossain Kamal Tushar.',
  ],
  location: 'Dhaka, Bangladesh',
  email: 'mdabu-2021911202@cs.du.ac.bd',
  phone: '+880 1751 777543',
  phoneHref: 'tel:+8801751777543',
  uran: 'https://uran.du.ac.bd/#/',
  github: 'https://github.com/puHoraira',
  linkedin: 'https://www.linkedin.com/in/abu-horaira-csedu1/',
  cv: 'Abu_Horaira_CV.pdf',
  photo: 'pp1.png',
};

export const thesis = {
  status: 'Ongoing',
  title:
    'An Edge-Deployable Agentic AI Framework for Multi-Domain Autonomous UAV Mission Execution with Task-Aware Dynamic LoRA Adaptation',
  summary:
    'An agentic AI system that turns natural-language commands into autonomous UAV missions. An on-device language model picks task-specific LoRA adapters on the fly, uses vision to understand the scene, plans the mission, and hands it to PX4-based flight control, all within the limits of embedded hardware.',
  domains: ['Agriculture', 'Emergency response', 'Surveillance'],
  group: 'URAN (UAV Research and Autonomous Navigation) research group',
  hardware: [
    'Built a quadcopter on an S500 frame from scratch; flew it by RC, then from my own mobile app.',
    'Added autonomous navigation with QGroundControl, then mission planning with the Gemini API.',
    'Moved to a multi-domain local LLM on a Jetson Orin NX with PX4, and obstacle avoidance using an ESP32, ultrasonic sensors and an Arducam ToF camera.',
    'Ran vision models on a Seeed Studio reCamera 2002 (64 GB) AI camera.',
    'Currently building a 5 kg payload drone with camera, sensors and edge AI for surveillance and farming.',
  ],
  components: [
    {
      title: 'On-device language model',
      text: 'Interprets mission commands without relying on a cloud connection.',
    },
    {
      title: 'Dynamic LoRA selection',
      text: 'Loads the right capability adapter for each task instead of one large general model.',
    },
    {
      title: 'Vision-based context',
      text: 'Uses the onboard camera feed to ground decisions in what the drone actually sees.',
    },
    {
      title: 'Mission planning + PX4',
      text: 'Converts plans into flight actions through PX4-based flight control.',
    },
  ],
  supervisor: {
    name: 'Dr. Mosaddek Hossain Kamal Tushar',
    title: 'Professor, Department of CSE, University of Dhaka',
    url: 'https://du.ac.bd/faculty/faculty_details/CSE/1764',
  },
};

export const preprint = {
  title:
    'Decentralised Drone Swarm Formation under Silent Failures with ACO Pheromone Claims and PSO Tuning',
  authors: ['Md. Abu Horaira'],
  venue: 'arXiv',
  category: 'cs.AI',
  year: 2026,
  submitted: '7 November 2026',
  arxivId: '2611.10454',
  url: 'https://arxiv.org/abs/2611.10454',
  pdf: 'https://arxiv.org/pdf/2611.10454',
  localPdf: '2611.10454v1.pdf',
  doi: '10.48550/arXiv.2611.10454',
  license: 'CC BY 4.0',
  details: '19 pages, 7 figures, 22 tables. Code, browser demo and raw results included.',
  summary:
    'A decentralised controller that lets a drone swarm form a picture without a central planner, even when nobody knows how many drones are alive, failures are silent, radio is short-range and lossy, and actuation is noisy. Ant colony optimisation assigns drones to positions through claims that behave like evaporating pheromone and are gossiped between neighbours, so evaporation doubles as failure detection. A particle swarm optimisation law flies the drones, a noise-buffered Voronoi filter keeps them apart, and PSO also tunes the controller offline.',
  facts: [
    { value: '95–99%', label: 'of runs formed the picture in the hardest regime' },
    { value: '96–100%', label: 'recovered after silently losing half the swarm' },
    { value: '300', label: 'drones, and 8 unseen shapes with no retuning' },
    { value: '5', label: 'overlaps in 21,088 runs' },
  ],
  findings: [
    'Proved that claims of destroyed drones vanish within bounded time and that conflicts between neighbours resolve consistently.',
    'Proved that survivors cover the picture to within a factor of two, and that drones cannot collide while their safety cells are feasible.',
    'Compared against a CBBA-style baseline: the benefit comes from the pheromone dynamics and from tuning, and our controller generalised better to unseen shapes.',
  ],
};

export const dataset = {
  title: 'An Image Dataset for Illegal Road Crossing Detection in Bangladesh',
  venue: 'Mendeley Data',
  version: 'Version 1',
  year: 2026,
  published: '22 September 2026',
  authors: [
    'Tawyabul Islam Tamim',
    'Md. Abu Horaira',
    'Md. Shahriar Kabir',
    'Mst. Irin Sultana',
    'Md. Adib Ahsan',
  ],
  doi: '10.17632/8bxthkv6m6.1',
  url: 'https://data.mendeley.com/datasets/8bxthkv6m6/1',
  license: 'CC BY 4.0',
  summary:
    'A group project to collect and annotate street-level images of pedestrians in Dhaka, then use them to train object detectors that tell apart people crossing mid-road from those on the roadside or sidewalk.',
  facts: [
    { value: '694', label: 'real-world images from Dhaka' },
    { value: '3', label: 'classes: middle, side, sidewalk' },
    { value: 'YOLO', label: 'format, ready for YOLOv8 and YOLO11' },
    { value: '3', label: 'resolutions: 640, 960 and 1280 px' },
  ],
  contributions: [
    'Collected and curated images covering different angles, lighting, traffic density and occlusion.',
    'Hand-labelled bounding boxes for a three-class scheme and a single-class "crossing" scheme.',
    'Prepared train / validation / test splits and ran object detection experiments with YOLO models.',
  ],
};

export const projects = [
  {
    slug: 'csedu-nexus',
    title: 'CSEDU Nexus',
    subtitle: 'Student club management system',
    year: '2026',
    featured: true,
    summary:
      'A full-stack platform that runs the day-to-day of a student club for CSE department, University of Dhaka',
    highlights: [
      'JWT authentication with refresh tokens, email OTP and role-based access control',
      'Two-phase elections with eligibility checks, voting, results and dispute handling',
      'Events and workshops with paid registration, QR check-in and PDF certificates',
      'bKash and SSLCommerz payments, finance reports and transaction tracking',
      'Video meetings via ZEGOCLOUD, notifications and email announcements',
      'Was deployed with Docker Compose behind Nginx (Let\'s Encrypt SSL) on an Azure VM (no longer live)',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Nginx', 'Azure'],
    github: 'https://github.com/puHoraira/CSEDU_Nexus',
  },
  {
    slug: 'travelheaven',
    title: 'TravelHeaven',
    subtitle: 'AI-powered travel planning platform',
    summary:
      'A MERN travel platform that uses Google Gemini for trip planning and pulls schedules from the Bangladesh Railway API. Includes collaborative itinerary editing and live chat.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'WebSocket'],
    github: 'https://github.com/puHoraira/TravelHeaven',
  },
  {
    slug: 'rescue-track',
    title: 'Rescue Track',
    subtitle: 'Disaster relief management system',
    summary:
      'Coordinates relief work across five user roles, with relief-camp management, inventory tracking and automatic replenishment, SSLCommerz donations and email updates.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'SSLCommerz', 'Nodemailer'],
    github: 'https://github.com/puHoraira/Rescue_Track',
  },
  {
    slug: 'learnsphere',
    title: 'LearnSphere',
    subtitle: 'Cross-platform EdTech app',
    summary:
      'A Flutter learning app for Android and iOS with courses, video lectures, assignments and quizzes, backed by Firebase Authentication and Cloud Firestore.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore'],
    github: 'https://github.com/puHoraira/edtech',
    extra: {
      label: 'Download APK',
      url: 'https://drive.google.com/drive/folders/10mQJtZjhcYVyHDqe6WLUhivX_pow-DzS?usp=sharing',
    },
  },
  {
    slug: 'hospital-management',
    title: 'Hospital Management System',
    subtitle: 'Healthcare operations platform',
    summary:
      'Patient registration, appointments, doctor records and billing for doctors, patients and administrators, built on Node.js with an Oracle SQL database.',
    stack: ['Node.js', 'Express', 'Oracle SQL'],
    github: 'https://github.com/puHoraira/hospitalManagement',
  },
  {
    slug: 'csedu-bank',
    title: 'CSEDU Bank Management',
    subtitle: 'Desktop banking application',
    summary:
      'A JavaFX desktop app with MySQL for account management and transactions: deposits, withdrawals and transfers, with login and an admin panel.',
    stack: ['Java', 'JavaFX', 'MySQL'],
    github: 'https://github.com/horaira1015/CSEDU_BANK_MANAGMENT_SYSTEM',
  },
];

export const earlierWork = [
  {
    title: 'DualGame',
    text: 'Chess and Tic-Tac-Toe with AI opponents, written in C++ with SDL2.',
    github: 'https://github.com/puHoraira/DualGameProject-CHESS-TICTACTOE-',
  },
  {
    title: 'ADC hardware project',
    text: 'Analog-to-digital converter circuit: design, build, testing and documentation.',
    github: 'https://github.com/horaira1015/ADC_EEE-project',
  },
];

export const education = [
  {
    school: 'University of Dhaka',
    degree: 'B.Sc. in Computer Science & Engineering',
    period: 'Aug 2022 – Jan 2027 (expected)',
    detail: 'CGPA 3.81 / 4.00 (up to 4th year, 1st semester)',
  },
  {
    school: 'Comilla Victoria Government College',
    degree: 'Higher Secondary Certificate (Science)',
    period: '2021',
    detail: 'GPA 5.00 / 5.00',
  },
  {
    school: 'Comilla Shikkha Board Model College',
    degree: 'Secondary School Certificate (Science)',
    period: '2019',
    detail: 'GPA 5.00 / 5.00',
  },
];

export const skills = [
  { group: 'Languages', items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'Dart'] },
  {
    group: 'Embedded & hardware',
    items: [
      'ESP32',
      'STM32F446RE',
      'Jetson Nano (4 GB)',
      'Jetson Orin NX (8 GB)',
      'Arducam ToF camera',
      'Seeed reCamera 2002 (64 GB)',
    ],
  },
  {
    group: 'UAV systems',
    items: ['PX4 Autopilot', 'MAVLink / MAVSDK', 'PX4 SITL + Gazebo', 'QGroundControl'],
  },
  {
    group: 'AI & ML',
    items: ['Machine learning', 'Local LLMs on edge', 'LoRA fine-tuning', 'Knowledge distillation', 'YOLO'],
  },
  { group: 'Web & backend', items: ['React', 'Node.js', 'Express', 'FastAPI', 'HTML', 'CSS'] },
  {
    group: 'Databases & tools',
    items: ['MongoDB', 'MySQL', 'Oracle SQL', 'Firebase', 'Git', 'GitHub', 'Linux', 'Android Studio'],
  },
];

export const interests = [
  'UAV systems',
  'Embedded systems',
  'Edge AI',
  'Swarm robotics',
  'Autonomous navigation',
];

