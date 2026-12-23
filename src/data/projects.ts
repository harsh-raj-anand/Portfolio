import type { ProjectItem } from '../types/portfolio';

export const projectCategories = ['All', 'Computer Vision', 'Machine Learning'] as const;

export const projectsData: ProjectItem[] = [
  {
    id: 'real-time-object-detection',
    title: 'Real-Time Object Detection System',
    subtitle: 'Python · YOLO · Roboflow · OpenCV · ONNX · TensorRT',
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
      'Built a real-time object detection system on a custom annotated dataset of ~700 images with GPU-accelerated inference via ONNX Runtime and TensorRT.',
    overview:
      'An end-to-end computer vision system built using YOLO-based models and OpenCV on a custom dataset of approximately 700 annotated gameplay images. Includes dataset preprocessing, model training, performance evaluation, iterative dataset refinement, and GPU-accelerated inference using ONNX Runtime and TensorRT. The dataset workspace is publicly accessible on Roboflow Universe.',
    role: 'Solo project covering dataset preparation (~700 images), annotation, model training, evaluation, and GPU-accelerated inference.',
    highlights: [
      'Developed a real-time object detection system using computer vision and YOLO-based models.',
      'Prepared and annotated a custom dataset of approximately 700 images.',
      'Performed dataset preprocessing, model training, and performance evaluation.',
      'Implemented GPU-accelerated inference using ONNX Runtime and TensorRT.',
      'Iteratively improved dataset quality and detection performance.',
    ],
    technologies: ['Python', 'YOLOv8', 'Roboflow', 'OpenCV', 'ONNX Runtime', 'TensorRT'],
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
    title: 'Handwritten Digit Recognition System',
    subtitle: 'Machine Learning · Python · EMNIST · Team Project',
    category: 'Machine Learning',
    featured: true,
    status: 'Team Project',
    visualType: 'emnist-classification',
    summary:
      'Developed a classification model for handwritten digit recognition using the EMNIST dataset as part of a collaborative team project.',
    overview:
      'A collaborative machine learning project focused on developing a supervised classification model for handwritten digit recognition using the EMNIST (Extended MNIST) dataset.',
    role: 'Collaborated with team members on machine learning model development.',
    highlights: [
      'Developed a classification model for handwritten digit recognition using the EMNIST dataset.',
      'Collaborated with team members on machine learning model development.',
    ],
    technologies: ['Python', 'Machine Learning', 'EMNIST Dataset', 'Classification'],
    links: [],
    notes: 'Repository link and detailed write-up coming soon.',
  },
];
