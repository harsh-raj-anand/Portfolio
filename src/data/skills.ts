import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description:
      'Core languages I use across coursework, problem-solving, and machine learning systems.',
    items: [
      { name: 'Python', context: 'ML pipelines, computer vision & Spoken Tutorial (80%)' },
      { name: 'C', context: 'NPTEL Elite (60%) & Edulogy (Grade A++)' },
      { name: 'C++', context: 'Spoken Tutorial Advanced Cpp (70%)' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    description: 'End-to-end supervised learning workflows from training through evaluation.',
    items: [
      { name: 'Supervised Learning', context: 'Structured & visual ML tasks' },
      { name: 'Classification', context: 'EMNIST handwritten digit modeling' },
      { name: 'Model Training', context: 'Iterative tuning & dataset refinement' },
      { name: 'Model Evaluation', context: 'Performance tracking & error analysis' },
    ],
  },
  {
    id: 'cv',
    title: 'Computer Vision',
    description: 'Building real-time visual detection workflows on custom annotated datasets.',
    items: [
      { name: 'OpenCV', context: 'Image & real-time video frame processing' },
      { name: 'YOLOv8', context: 'Custom object detection training & inference' },
      { name: 'Object Detection', context: 'End-to-end detection system (~700 images)' },
      { name: 'Image Annotation', context: 'Bounding-box labeling & quality checks' },
    ],
  },
  {
    id: 'libraries',
    title: 'Frameworks & Libraries',
    description:
      'Deep learning, classical ML, numerical computing, and visualization tools in Python.',
    items: [
      { name: 'PyTorch', context: 'Deep learning & vision modeling' },
      { name: 'Scikit-learn', context: 'Classical ML algorithms & evaluation' },
      { name: 'NumPy', context: 'Numerical arrays & matrix operations' },
      { name: 'Pandas', context: 'Tabular data wrangling & analysis' },
      { name: 'Matplotlib', context: 'Training curves & result plotting' },
      { name: 'Seaborn', context: 'Statistical data visualization' },
    ],
  },
  {
    id: 'deployment',
    title: 'Model Deployment & Optimization',
    description:
      'Exporting and accelerating trained vision models for low-latency GPU inference.',
    items: [
      { name: 'ONNX', context: 'Interoperable model export format' },
      { name: 'ONNX Runtime', context: 'Fast cross-platform inference engine' },
      { name: 'TensorRT', context: 'GPU-accelerated inference optimization' },
      { name: 'CUDA', context: 'GPU compute acceleration' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    description: 'Platforms for version control, dataset annotation, and experimentation.',
    items: [
      { name: 'Git', context: 'Version control & branching workflows' },
      { name: 'GitHub', context: 'Repositories, documentation & collaboration' },
      { name: 'Roboflow', context: 'Dataset management & YOLO workflows' },
      { name: 'Label Studio', context: 'Image labeling & annotation workspace' },
      { name: 'Jupyter Notebook', context: 'Interactive experimentation & analysis' },
    ],
  },
  {
    id: 'data',
    title: 'Data Processing',
    description: 'Preparing clean, augmented datasets to improve model reliability.',
    items: [
      { name: 'Data Cleaning', context: 'Filtering noisy & inconsistent samples' },
      { name: 'Data Preprocessing', context: 'Formatting, normalization & splits' },
      { name: 'Data Augmentation', context: 'Expanding dataset diversity for vision tasks' },
    ],
  },
  {
    id: 'professional',
    title: 'Professional Strengths',
    description: 'Habits I bring to engineering problems, coursework, and team collaboration.',
    items: [
      { name: 'Analytical Thinking', context: 'Breaking complex problems into clear steps' },
      { name: 'Problem-Solving', context: 'Algorithmic & practical debugging' },
      { name: 'Communication & Soft Skills', context: 'NPTEL Elite certification (70%)' },
    ],
  },
];
