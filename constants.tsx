
import { Skill, Project, Experience, CourseModule } from './types.ts';

export const HERO_DATA = {
  name: "Sirpy",
  title: "Robotics Software Engineer | Embedded Systems Specialist",
  bio: "Robotics Engineer architecting intelligent autonomous systems and real-time embedded firmware. Specializing in bridging the gap between deep learning perception models and hardware actuation using ROS2, STM32, and Python.",
  metrics: [
    { label: "R&D Experience", value: "3+ Years" },
    { label: "Projects Delivered", value: "8 Major" },
    { label: "Model Accuracy", value: "99.9%" },
    { label: "Full Stack", value: "Robotics" }
  ]
};

export const SKILLS: Skill[] = [
  // Robotics & Control
  { id: 'r1', name: 'ROS / ROS2', icon: 'Bot', progress: 95, category: 'robotics', description: 'Node management, Topics, Messaging middleware' },
  { id: 'r2', name: 'Kinematics', icon: 'Settings', progress: 88, category: 'robotics', description: 'D-H Parameters, Forward/Inverse, Jacobian' },
  { id: 'r3', name: 'Control Theory', icon: 'Zap', progress: 90, category: 'robotics', description: 'PID Tuning, Loop Feedback, State Machines' },
  { id: 'r4', name: 'Simulation', icon: 'Monitor', progress: 85, category: 'robotics', description: 'Webots, Gazebo (TurtleBot3), V-REP' },
  // AI & CV
  { id: 'a1', name: 'Deep Learning', icon: 'Brain', progress: 92, category: 'ai', description: 'TensorFlow/Keras, CNN Architecture (Conv2D)' },
  { id: 'a2', name: 'Computer Vision', icon: 'Eye', progress: 94, category: 'ai', description: 'OpenCV, Object Detection, Preprocessing' },
  { id: 'a3', name: 'AI Algorithms', icon: 'Network', progress: 89, category: 'ai', description: 'Minimax, A* Planning, Sensor Fusion' },
  { id: 'a4', name: 'Optimization', icon: 'Activity', progress: 82, category: 'ai', description: 'Hyperparameter tuning, Loss Analysis' },
  // Embedded & Hardware
  { id: 'e1', name: 'STM32 / ARM', icon: 'Microchip', progress: 90, category: 'embedded', description: 'Cortex-M, Bare-Metal, Register Manipulation' },
  { id: 'e2', name: 'PCB Design', icon: 'Layers', progress: 88, category: 'embedded', description: 'KiCad 8.0, Buck Converters, Signal Conditioning' },
  { id: 'e3', name: 'Firmware', icon: 'Cpu', progress: 93, category: 'embedded', description: 'Embedded C/C++, Mbed OS, RTOS' },
  { id: 'e4', name: 'Prototyping', icon: 'Printer', progress: 85, category: 'embedded', description: '3D Printing (Fusion 360), Soldering (SMD)' },
  // Tools & Protocols
  { id: 't1', name: 'Languages', icon: 'Code', progress: 95, category: 'tools', description: 'Python (Advanced), C++, MATLAB' },
  { id: 't2', name: 'DevOps', icon: 'Github', progress: 85, category: 'tools', description: 'Git/GitHub, Trello (Agile/Kanban)' },
  { id: 't3', name: 'Connectivity', icon: 'Wifi', progress: 88, category: 'tools', description: 'UART, I2C, SPI, MQTT, Bluetooth' }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Alpha Mini Traffic Assistant',
    role: 'Lead Software Architect',
    description: 'Orchestrated a humanoid robot architecture integrating facial recognition for attendance, IR-based obstacle avoidance, and asynchronous voice interaction using Python asyncio event loops.',
    keyMetric: '<200ms latency in 3-subsystem integration',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800',
    tags: ['Python SDK', 'Asyncio', 'OpenCV', 'Facial Rec'],
    status: 'COMPLETED',
    projId: 'ALPHA-MINI'
  },
  {
    id: 'p2',
    title: 'CNN Object Classifier',
    role: 'AI Research Engineer',
    description: 'Engineered a custom Convolutional Neural Network (CNN) pipeline; trained on 60,000 images and deployed into a Webots simulation for real-time robotic object classification.',
    keyMetric: '99.96% Accuracy on CIFAR-10 Dataset',
    image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=800',
    tags: ['TensorFlow', 'Keras', 'Webots', 'Matplotlib'],
    status: 'COMPLETED',
    projId: 'CNN-VISION'
  },
  {
    id: 'p3',
    title: 'Autonomous Surveillance Rover',
    role: 'Firmware Engineer',
    description: 'Developed a bare-metal C++ control system on an STM32 microcontroller; implemented a state machine that fuses Ultrasonic and PIR data to detect intruders autonomously.',
    keyMetric: 'Real-Time Sensor Fusion (Poll rate <50ms)',
    image: 'https://images.unsplash.com/photo-1531746790731-6c2079ee396f?auto=format&fit=crop&q=80&w=800',
    tags: ['STM32 Nucleo', 'C++', 'Mbed OS', 'PIR Sensors'],
    status: 'PROTOTYPE',
    projId: 'SURVEIL-ROV'
  },
  {
    id: 'p4',
    title: 'Custom 5V Buck Converter PCB',
    role: 'Electronics Hardware Engineer',
    description: 'Designed a manufacturing-ready PCB for a DC-DC Step-Down converter; performed schematic capture, track width calculation, and thermal relief design.',
    keyMetric: 'Stable 5.0V Output with <50mV Ripple',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    tags: ['KiCad 8.0', 'SPICE', 'LM2576 Regulator'],
    status: 'DEPLOYED',
    projId: 'POWER-MOD'
  },
  {
    id: 'p5',
    title: 'Strategic Game AI Engine',
    role: 'Algorithm Developer',
    description: 'Implemented a recursive Minimax algorithm with depth-pruning to create an optimal AI agent for Tic-Tac-Toe; wrapped in a responsive Tkinter GUI.',
    keyMetric: 'Unbeatable Win Rate (Hard Mode)',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    tags: ['Python', 'Minimax', 'Tkinter'],
    status: 'COMPLETED',
    projId: 'GAME-AI'
  }
];

export const EXPERIENCE_HISTORY: Experience[] = [
  {
    id: 'ex1',
    branch: 'feature/humanoid-integration',
    period: 'Sep 2025 – Dec 2025',
    role: 'Software Integration Lead',
    company: 'Team Project Module',
    description: 'Led a team of 4 to deploy a Humanoid Traffic Assistant; successfully managed version control via GitHub and synchronized hardware/software workstreams using Agile methodology on Trello.',
    tech: ['GitHub', 'Trello', 'Agile', 'Humanoid Robotics'],
    icon: 'Rocket'
  },
  {
    id: 'ex2',
    branch: 'dev/cnn-optimization',
    period: 'May 2025 – Aug 2025',
    role: 'AI Model Developer',
    company: 'Applied Robotics & AI',
    description: 'Optimized a Deep Learning model architecture, comparing SGD vs. Adam optimizers to achieve a 30% improvement in convergence speed for robotic vision tasks.',
    tech: ['TensorFlow', 'Adam Optimizer', 'CNN', 'Optimization'],
    icon: 'Brain'
  },
  {
    id: 'ex3',
    branch: 'master/stm32-firmware',
    period: 'Jan 2025 – May 2025',
    role: 'Embedded Systems Engineer',
    company: 'Embedded Design Module',
    description: 'Engineered a C++ based sensor-fusion controller for the STM32 Nucleo, implementing direct register access and hardware interrupts for reliable real-time performance.',
    tech: ['C++', 'STM32 Nucleo', 'Bare-Metal', 'Interrupts'],
    icon: 'Cpu'
  }
];

export const ACADEMIC_LOGS: CourseModule[] = [
  {
    id: 'm1',
    name: 'Introduction to Robotics',
    year: 1,
    concepts: ['ROS Nodes/Topics', 'Differential Drive', 'Virtualization'],
    practical: 'TurtleBot Navigation in Gazebo',
    skills: ['ROS', 'Linux CLI', 'Gazebo']
  },
  {
    id: 'm2',
    name: 'Embedded System Design',
    year: 2,
    concepts: ['ARM Cortex', 'RTOS (Mbed)', 'GPIO/ADC/PWM'],
    practical: 'Smart Automation System on STM32',
    skills: ['STM32', 'Mbed OS', 'ADC/PWM']
  },
  {
    id: 'm3',
    name: 'Machine Learning',
    year: 3,
    concepts: ['RL Navigation', 'SVM vs CNN', 'Policy Gradients'],
    practical: 'Training maze-solving agent (Q-Learning)',
    skills: ['PyTorch', 'Reinforcement Learning', 'Model Eval']
  },
  {
    id: 'm4',
    name: 'Industrial Robotics',
    year: 3,
    concepts: ['Inverse Kinematics', 'Path Planning (RRT)', '6-Axis Arms'],
    practical: 'Pick-and-Place sorting (UR5/KUKA)',
    skills: ['Industrial Arms', 'RRT Path Planning']
  }
];
