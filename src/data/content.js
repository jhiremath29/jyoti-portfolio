// ============================================================
// PORTFOLIO CONTENT — single source of truth
// Only edit this file to update text shown on the site.
//
// Anything wrapped in [[ ]] or labelled "PENDING" is a
// placeholder for information not yet confirmed. Replace it
// with real details as soon as they're available — do not
// leave placeholders live on a deployed site.
// ============================================================

export const profile = {
  name: 'Jyoti Hiremath',
  title: 'Final-Year Electronics & Communication Engineering Student',
  tagline:
    'Building at the intersection of embedded systems and deep learning — from signal circuits to neural networks.',
  location: 'Dharwad, India',
  email: 'jhiremath29@gmail.com',
  phone: '7411749491', // Not displayed publicly by default — see Contact section note.
  linkedin: '', // TODO: add full LinkedIn URL
  github: '', // TODO: add full GitHub profile URL
  resumeFile: '/resume.pdf',
}

export const about = {
  summary:
    "I'm a final-year Electronics and Communication Engineering student at KLS Vishwanath Rao Deshpande Institute of Technology, Haliyal, currently in my 7th semester. I completed a C/C++ internship at Winsoft Solutions and have been building on that foundation with Python, deep learning, VLSI, and embedded systems. I'm especially interested in applying deep learning to real-world signal and image problems, alongside my core ECE coursework. I've gained hands-on exposure through hackathons and technical activities, and I'm a fast learner who enjoys solving problems across both the software and electronics domains.",
}

export const education = [
  {
    degree: 'B.E. Electronics and Communication Engineering',
    institution: 'KLS Vishwanath Rao Deshpande Institute of Technology, Haliyal',
    period: 'Sept 2025 – July 2027',
    score: 'CGPA: 7.95',
  },
  {
    degree: 'Pre-University Education (PCMB)',
    institution: 'ICS Mahesh PU Science College, Dharwad',
    period: '',
    score: '91.33%',
  },
  {
    degree: 'Secondary Education',
    institution: 'Shanti Sadan High School, Dharwad',
    period: '',
    score: '90.24%',
  },
]

export const internship = {
  role: 'C / C++ Development Intern',
  company: 'Winsoft Solutions Pvt. Ltd.',
  duration: '1 month',
  description:
    'Contributed to practical development tasks and strengthened core programming skills through hands-on assignments in C and C++. Demonstrated problem-solving ability and delivered well-structured code in a professional environment.',
}

export const projects = [
  {
    id: 'traffic-signal',
    category: 'Embedded Systems',
    title: 'Intelligent Traffic Signal Control System',
    description:
      'A microcontroller-based traffic management system built on Arduino, implementing precise timing logic and hardware control to simulate real-world signal coordination.',
    stack: ['Arduino', 'Embedded C', 'Microcontrollers'],
    status: 'complete',
    repoStatus: 'PENDING', // No GitHub link yet — flagged as a pre-launch task.
  },
  {
    id: 'color-restoration',
    category: 'Deep Learning',
    title: 'Deep Learning-Based Color Restoration of Vintage Grayscale Images',
    description:
      'An autoencoder-based image restoration system that reconstructs plausible color from grayscale photographs, using an encoder–decoder neural network trained on a publicly available Kaggle dataset. Built and experimented with using both TensorFlow/Keras and PyTorch.',
    stack: ['Python', 'TensorFlow/Keras', 'PyTorch', 'Autoencoders'],
    status: 'complete',
    repoStatus: 'PENDING',
    detailsNote:
      'Pending confirmation: which framework (TensorFlow/Keras or PyTorch) was used for the final model, quantitative evaluation metrics, and the GitHub repository link.',
  },
  {
    id: 'retinal-detection',
    category: 'Medical AI',
    title: 'AI-Based Retinal Eye Disease Detection Using Deep Learning',
    description:
      'A deep learning project focused on retinal eye disease detection. Currently in progress — technical details will be added once the implementation and results are finalized.',
    stack: ['Deep Learning'],
    status: 'in-progress',
    repoStatus: 'PENDING',
    detailsNote:
      'Dataset, model architecture, disease classes, and results are not yet finalized and will be added once confirmed.',
  },
]

export const skills = {
  'Programming Languages': ['Python', 'C', 'C++', 'Assembly Level Programming (ALP)'],
  'Tools & Platforms': ['VS Code', 'MATLAB', 'GitHub', 'SolidEdge', 'Code::Blocks'],
  'Soft Skills': [
    'Communication',
    'Analytical & Critical Thinking',
    'Leadership',
    'Time Management',
    'Teamwork',
    'Problem Solving',
    'Adaptability',
  ],
  Languages: ['English', 'Hindi', 'Kannada', 'Marathi'],
}
