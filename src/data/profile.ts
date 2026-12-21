import type { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Harsh Raj Anand',
  shortName: 'Harsh Raj Anand',
  monogram: 'H',
  headline: 'Computer Science & Engineering (AI & ML) Undergraduate',
  tagline: 'Dataset preparation, computer vision, and practical Python engineering.',
  statusBadge: 'Seeking AI/ML Engineer Internships',
  summary:
    'B.Tech student in Computer Science and Engineering (AI & ML) with hands-on experience through academic and personal work in dataset preparation, computer vision, image annotation, and object detection using Python, YOLO, Roboflow, NumPy, and Pandas.',
  aboutParagraphs: [
    'I am currently pursuing a B.Tech in Computer Science and Engineering (AI & ML) at B. P. Mandal College of Engineering, Madhepura (Bihar Engineering University, Patna). My work centers on the practical foundations of applied machine learning—curating datasets, annotating images carefully, preprocessing data, and building object detection and classification workflows.',
    'Alongside my degree, I work with Python, C, and C++ as well as NumPy, Pandas, Matplotlib, Seaborn, and Scikit-Learn, backed by proctored IIT Bombay Spoken Tutorial exams, NPTEL coursework, and focused six-week online internship training programs.',
    'I am seeking an AI/ML Engineer Internship where I can contribute to real engineering work, deepen my model evaluation skills, and learn from experienced teams.',
  ],
  focusAreas: [
    {
      title: 'Computer Vision & Object Detection',
      description:
        'End-to-end dataset preparation, bounding-box image annotation, and object detection workflows using Roboflow and YOLO.',
    },
    {
      title: 'Data Preparation & Modeling',
      description:
        'Preprocessing, visualizing, and training classification workflows with Python, NumPy, Pandas, Matplotlib, Seaborn, and Scikit-Learn.',
    },
    {
      title: 'Core Programming Foundations',
      description:
        'Building disciplined problem-solving habits in Python, C, and C++, supported by version control with Git and GitHub.',
    },
  ],
  location: 'Bihar, India',
  email: 'Harshraj3134@gmail.com',
  resume: {
    filePath: 'resume/Harsh-Raj-Anand-Resume.pdf',
    downloadFilename: 'Harsh_Raj_Anand_Resume.pdf',
    versionLabel: 'Original Resume · 21 Dec 2026',
    updatedDate: '21 Dec 2026',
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
      detail: 'BPMCE Madhepura · 2023 – Present',
    },
    {
      label: 'CGPA',
      value: '7.57 / 10',
      detail: 'Up to the 6th semester',
    },
    {
      label: 'Credentials',
      value: '13 Completed',
      detail: 'Courses, training & exams',
    },
    {
      label: 'Base',
      value: 'Bihar, India',
      detail: 'Open to remote & on-site roles',
    },
  ],
};
