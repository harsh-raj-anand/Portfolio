import type { ProjectItem } from '../types/portfolio';

export const projectCategories = ['All', 'Computer Vision', 'Machine Learning'] as const;

export const projectsData: ProjectItem[] = [
  {
    id: 'free-fire-object-detection',
    title: 'Free Fire In-Game Object Detection',
    subtitle: 'Computer Vision · Roboflow Universe',
    category: 'Computer Vision',
    featured: true,
    status: 'Published Dataset',
    visualType: 'object-detection',
    thumbnail: {
      src: 'images/projects/free-fire-object-detection.webp',
      src720: 'images/projects/free-fire-object-detection-720.webp',
      alt: 'Free Fire gameplay frame overlaid with Roboflow object detection bounding boxes identifying the minimap, player, trees, distant enemy, and HP bar with confidence scores',
    },
    summary:
      'Built an object detection model on Roboflow to identify in-game elements, complete with a public workspace on Roboflow Universe.',
    overview:
      'This project applies core computer vision skills—dataset preparation, bounding-box image annotation, and object detection—to gameplay scenes from Free Fire using Roboflow. The project workspace is publicly accessible on Roboflow Universe.',
    role: 'Solo project covering dataset organization, annotation workflow, and model setup on Roboflow.',
    highlights: [
      'Prepared and annotated gameplay imagery for multi-element detection.',
      'Configured the object detection workflow on Roboflow using YOLO pipelines.',
      'Published the workspace publicly on Roboflow Universe for exploration.',
    ],
    technologies: ['Roboflow', 'Object Detection', 'Image Annotation', 'Computer Vision'],
    links: [
      {
        label: 'View on Roboflow Universe',
        href: 'https://universe.roboflow.com/object-detection-8dfwz/free-fire-in-game-object-detection',
        kind: 'roboflow',
      },
    ],
  },
  {
    id: 'handwritten-digit-recognition',
    title: 'Hand-Written Digit Recognition System',
    subtitle: 'Team Project · EMNIST Classification',
    category: 'Machine Learning',
    featured: true,
    status: 'Team Project',
    visualType: 'emnist-classification',
    summary:
      'Built a machine learning classification model trained on the EMNIST dataset to recognize handwritten digits as part of a team project.',
    overview:
      'A collaborative project focused on training a supervised classification pipeline on the EMNIST (Extended MNIST) dataset to classify handwritten digits, reinforcing data preprocessing, modeling, and team development practices.',
    role: 'Team member contributing to the EMNIST classification modeling workflow.',
    highlights: [
      'Worked with the EMNIST handwritten digit dataset for supervised classification.',
      'Applied Python-based machine learning preprocessing and training workflows.',
      'Collaborated with teammates across experimentation and review.',
    ],
    technologies: ['Python', 'Machine Learning', 'EMNIST Dataset', 'Classification'],
    links: [],
    notes: 'Repository link and detailed write-up coming soon.',
  },
];
