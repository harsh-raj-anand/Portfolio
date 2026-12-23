import type { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Harsh Raj Anand',
  shortName: 'Harsh Raj Anand',
  monogram: 'H',
  headline: 'Computer Science & Engineering (AI & ML) Undergraduate',
  tagline: 'Real-time computer vision, model optimization, and practical Python engineering.',
  statusBadge: 'Seeking AI/ML Engineer Internships',
  summary:
    'Computer Science and Engineering (AI & ML) undergraduate with hands-on experience in Python, machine learning, computer vision, dataset preparation, and YOLO-based object detection. Skilled in data preprocessing, image annotation, and model development using Roboflow, NumPy, Pandas, and Scikit-learn.',
  aboutParagraphs: [
    'I am pursuing a B.Tech in Computer Science and Engineering (AI & ML) at B. P. Mandal College of Engineering, Madhepura (Bihar Engineering University, Patna, expected graduation 2027). My work focuses on end-to-end applied ML—curating and augmenting datasets, annotating images carefully, training models, and optimizing real-time inference.',
    'My toolkit spans Python, C, and C++ alongside PyTorch, OpenCV, YOLOv8, Scikit-learn, NumPy, Pandas, Matplotlib, and Seaborn, with deployment experience using ONNX Runtime, TensorRT, and CUDA. I manage dataset and experiment workflows with Roboflow, Label Studio, Jupyter Notebook, Git, and GitHub.',
    'I am seeking an AI/ML Engineer Internship where I can apply these foundations to real-world machine learning systems and continue growing alongside experienced engineering teams.',
  ],
  focusAreas: [
    {
      title: 'Computer Vision & Object Detection',
      description:
        'Custom dataset curation, bounding-box annotation, augmentation, and YOLOv8 object detection using OpenCV, Roboflow, and Label Studio.',
    },
    {
      title: 'Inference & Model Optimization',
      description:
        'GPU-accelerated real-time inference and deployment workflows built with ONNX, ONNX Runtime, TensorRT, and CUDA.',
    },
    {
      title: 'Machine Learning & Data Engineering',
      description:
        'Supervised learning, preprocessing, visualization, and evaluation using PyTorch, Scikit-learn, NumPy, Pandas, Matplotlib, and Seaborn.',
    },
  ],
  location: 'Banka, Bihar, India',
  email: 'Harshraj3134@gmail.com',
  resume: {
    filePath: 'resume/Harsh-Raj-Anand-Resume.pdf',
    downloadFilename: 'Harsh_Raj_Anand_Resume.pdf',
    versionLabel: 'Original Resume · 23 Dec 2026',
    updatedDate: '23 Dec 2026',
  },
  portrait: {
    webp480: 'images/profile/harsh-raj-anand-480.webp',
    webp800: 'images/profile/harsh-raj-anand-800.webp',
    jpg800: 'images/profile/harsh-raj-anand-800.jpg',
    alt: 'Portrait photograph of Harsh Raj Anand in a white collared shirt standing beside a sunlit window',
  },
  languages: [
    { name: 'Hindi', proficiency: 'Native' },
    { name: 'English', proficiency: 'Advanced' },
  ],
  highlights: [
    {
      label: 'Degree',
      value: 'B.Tech CSE (AI & ML)',
      detail: 'BPMCE Madhepura · 2023 – 2027 (Expected)',
    },
    {
      label: 'CGPA',
      value: '7.57 / 10',
      detail: 'Up to the 6th semester',
    },
    {
      label: 'Credentials',
      value: '6 Completed',
      detail: 'Courses, training & exams',
    },
    {
      label: 'Base',
      value: 'Banka, Bihar',
      detail: 'Open to remote & on-site roles',
    },
  ],
};
