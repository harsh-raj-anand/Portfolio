import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    description:
      'Languages I use for coursework, problem-solving, and machine learning projects.',
    items: [
      { name: 'Python', context: 'ML pipelines, scripting & Spoken Tutorial (80%)' },
      { name: 'C', context: 'NPTEL Elite (60%), Spoken Tutorial (80%) & Sololearn' },
      { name: 'C++', context: 'Spoken Tutorial Advanced Cpp (70%)' },
    ],
  },
  {
    id: 'ai-cv',
    title: 'Machine Learning & Computer Vision',
    description:
      'Building visual and classification workflows from dataset preparation through modeling.',
    items: [
      {
        name: 'Machine Learning',
        context: 'EMNIST classification & EzyIntern training (95%)',
      },
      { name: 'Object Detection', context: 'In-game detection project using Roboflow' },
      { name: 'YOLO', context: 'Object detection workflows & model training' },
      { name: 'Image Annotation', context: 'Bounding-box labeling & visual curation' },
    ],
  },
  {
    id: 'libraries',
    title: 'Python ML & Data Libraries',
    description:
      'Scientific Python stack for numerical computing, visualization, and classical modeling.',
    items: [
      { name: 'NumPy', context: 'Numerical arrays & matrix operations' },
      { name: 'Pandas', context: 'Tabular data wrangling & preprocessing' },
      { name: 'Matplotlib', context: 'Data & training curve plotting' },
      { name: 'Seaborn', context: 'Statistical data visualization' },
      { name: 'Scikit-Learn', context: 'Classical ML algorithms & evaluation' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Version Control',
    description: 'Tools I rely on to manage datasets, collaborate, and track code changes.',
    items: [
      { name: 'Roboflow', context: 'Dataset management & object detection workspace' },
      { name: 'Git', context: 'Version control & branching workflows' },
      { name: 'GitHub', context: 'Repositories, documentation & collaboration' },
    ],
  },
  {
    id: 'data',
    title: 'Data Skills',
    description: 'Turning raw inputs into clean, well-structured datasets ready for training.',
    items: [
      { name: 'Data Preprocessing', context: 'Cleaning, formatting & structuring inputs' },
      { name: 'Dataset Preparation', context: 'Visual dataset organization & annotation' },
    ],
  },
  {
    id: 'cs-security',
    title: 'CS & Cybersecurity Basics',
    description:
      'Core computing and security fundamentals built through Cisco and IIT Bombay coursework.',
    items: [
      { name: 'Cybersecurity Basics', context: 'Cisco Networking Academy (2 courses)' },
      { name: 'Computer Fundamentals', context: 'Spoken Tutorial assessment (100%)' },
    ],
  },
  {
    id: 'professional',
    title: 'Professional Strengths',
    description: 'Habits I bring to engineering problems, coursework, and team collaboration.',
    items: [
      { name: 'Analytical Thinking', context: 'Breaking complex problems into clear steps' },
      { name: 'Problem-Solving', context: 'Algorithmic & practical project debugging' },
      { name: 'Communication & Soft Skills', context: 'NPTEL Elite certification (70%)' },
    ],
  },
];
