import { Course } from "@/components/CourseRecommendations";

interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  topics: string[];
  completed: boolean;
  stepNumber?: number;  // Added step number for sequential ordering
  prerequisites?: string[]; // Added prerequisites
  learningOutcomes?: string[]; // Added learning outcomes
}

interface RoadmapSection {
  id: string;
  title: string;
  description: string;
  modules: Module[];
  order: number; // Added explicit order for sections
}

export interface Roadmap {
  courseName: string;
  courseDescription: string;
  estimatedCompletion: string;
  sections: RoadmapSection[];
  totalSteps: number; // Total number of steps in the roadmap
  hoursPerWeek?: number; // Added user's weekly time commitment
}

// Enhanced topic mappings with more structured learning paths
const topicMappings: Record<string, {
  sectionTitle: string;
  sectionDescription: string;
  sectionOrder: number;
  modules: Partial<Module>[];
}> = {
  // Web Development topics
  'HTML': {
    sectionTitle: 'Foundations of Web Development',
    sectionDescription: 'Master the core building blocks of the web',
    sectionOrder: 1,
    modules: [
      {
        title: 'HTML5 Fundamentals',
        description: 'Learn the essential structure of web pages and document semantics.',
        duration: '1 week',
        topics: ['HTML5', 'Document Structure', 'Elements'],
        stepNumber: 1,
        learningOutcomes: [
          'Create properly structured HTML documents',
          'Understand semantic markup and its importance',
          'Build accessible web pages with proper HTML elements'
        ]
      },
      {
        title: 'HTML5 Advanced Features',
        description: 'Master advanced HTML5 features including forms, media, and accessibility.',
        duration: '1 week',
        topics: ['HTML5 Forms', 'Audio/Video', 'Accessibility'],
        stepNumber: 2,
        prerequisites: ['HTML5 Fundamentals'],
        learningOutcomes: [
          'Build complex forms with validation',
          'Embed and control media content',
          'Create accessible web content following WCAG guidelines'
        ]
      }
    ]
  },
  'CSS': {
    sectionTitle: 'Foundations of Web Development',
    sectionDescription: 'Master the core building blocks of the web',
    sectionOrder: 1,
    modules: [
      {
        title: 'CSS3 Fundamentals',
        description: 'Learn the essentials of styling web pages with CSS3.',
        duration: '1 week',
        topics: ['CSS3', 'Selectors', 'Box Model'],
        stepNumber: 3,
        prerequisites: ['HTML5 Fundamentals'],
        learningOutcomes: [
          'Apply CSS styling to HTML documents',
          'Understand the CSS box model and layout principles',
          'Create responsive designs with media queries'
        ]
      },
      {
        title: 'CSS Layout & Animation',
        description: 'Master modern CSS layout techniques and animations.',
        duration: '1 week',
        topics: ['Flexbox', 'CSS Grid', 'CSS Animations'],
        stepNumber: 4,
        prerequisites: ['CSS3 Fundamentals'],
        learningOutcomes: [
          'Create complex layouts with Flexbox and Grid',
          'Build responsive designs for all device sizes',
          'Add engaging animations and transitions to web pages'
        ]
      }
    ]
  },
  'JavaScript': {
    sectionTitle: 'Interactive Web Development',
    sectionDescription: 'Add interactivity and dynamic behavior to your websites',
    sectionOrder: 2,
    modules: [
      {
        title: 'JavaScript Fundamentals',
        description: 'Learn core JavaScript concepts including variables, functions, and control flow.',
        duration: '2 weeks',
        topics: ['JavaScript Syntax', 'Variables', 'Functions'],
        stepNumber: 5,
        prerequisites: ['HTML5 Advanced Features', 'CSS Layout & Animation'],
        learningOutcomes: [
          'Write and execute JavaScript code',
          'Understand variables, data types, and operators',
          'Create and use functions to organize code'
        ]
      },
      {
        title: 'DOM Manipulation',
        description: 'Learn to interact with the Document Object Model to create dynamic web pages.',
        duration: '1 week',
        topics: ['DOM', 'Events', 'DOM Methods'],
        stepNumber: 6,
        prerequisites: ['JavaScript Fundamentals'],
        learningOutcomes: [
          'Select and modify HTML elements with JavaScript',
          'Handle user events like clicks and form submissions',
          'Dynamically update page content based on user interactions'
        ]
      },
      {
        title: 'Advanced JavaScript Concepts',
        description: 'Master advanced JS topics including asynchronous programming and modern ES6+ features.',
        duration: '2 weeks',
        topics: ['Promises', 'Async/Await', 'ES6+', 'Fetch API'],
        stepNumber: 7,
        prerequisites: ['DOM Manipulation'],
        learningOutcomes: [
          'Work with asynchronous JavaScript using Promises and async/await',
          'Fetch and process data from APIs',
          'Use modern ES6+ features to write cleaner code'
        ]
      }
    ]
  },
  'React': {
    sectionTitle: 'Modern Frontend Frameworks',
    sectionDescription: 'Build dynamic web applications with popular frontend libraries',
    sectionOrder: 3,
    modules: [
      {
        title: 'React Fundamentals',
        description: 'Learn the core concepts of React including components and props.',
        duration: '2 weeks',
        topics: ['React', 'JSX', 'Components', 'Props'],
        stepNumber: 8,
        prerequisites: ['Advanced JavaScript Concepts'],
        learningOutcomes: [
          'Create functional and class components',
          'Pass data between components using props',
          'Understand the React component lifecycle'
        ]
      },
      {
        title: 'React State Management',
        description: 'Master state management in React applications.',
        duration: '1 week',
        topics: ['React State', 'Hooks', 'Context API'],
        stepNumber: 9,
        prerequisites: ['React Fundamentals'],
        learningOutcomes: [
          'Manage component state with useState and useReducer',
          'Share state across components with Context API',
          'Implement side effects with useEffect'
        ]
      },
      {
        title: 'React Router and API Integration',
        description: 'Build multi-page React applications with navigation and API integration.',
        duration: '1 week',
        topics: ['React Router', 'API Integration', 'Custom Hooks'],
        stepNumber: 10,
        prerequisites: ['React State Management'],
        learningOutcomes: [
          'Implement client-side routing with React Router',
          'Fetch and display data from APIs',
          'Create custom hooks for reusable logic'
        ]
      },
      {
        title: 'Frontend Project: React Application',
        description: 'Build a complete React application from scratch.',
        duration: '2 weeks',
        topics: ['Project', 'React', 'Frontend Development'],
        stepNumber: 11,
        prerequisites: ['React Router and API Integration'],
        learningOutcomes: [
          'Plan and architect a React application',
          'Implement a complete frontend with multiple features',
          'Deploy a React application to production'
        ]
      }
    ]
  },
  'Node.js': {
    sectionTitle: 'Backend Development',
    sectionDescription: 'Build server-side applications with Node.js',
    sectionOrder: 4,
    modules: [
      {
        title: 'Node.js Foundations',
        description: 'Learn the basics of Node.js and server-side JavaScript.',
        duration: '1 week',
        topics: ['Node.js', 'NPM', 'Modules'],
        stepNumber: 12,
        prerequisites: ['Advanced JavaScript Concepts'],
        learningOutcomes: [
          'Set up a Node.js development environment',
          'Understand the Node.js module system',
          'Work with the Node.js standard library'
        ]
      },
      {
        title: 'Express.js Framework',
        description: 'Build web servers and APIs with Express.js.',
        duration: '1 week',
        topics: ['Express.js', 'Middleware', 'Routing'],
        stepNumber: 13,
        prerequisites: ['Node.js Foundations'],
        learningOutcomes: [
          'Create an Express.js server',
          'Implement routes and middleware',
          'Handle HTTP requests and responses'
        ]
      },
      {
        title: 'RESTful API Development',
        description: 'Design and build RESTful APIs following best practices.',
        duration: '1 week',
        topics: ['REST APIs', 'CRUD Operations', 'API Design'],
        stepNumber: 14,
        prerequisites: ['Express.js Framework'],
        learningOutcomes: [
          'Design RESTful API endpoints',
          'Implement CRUD operations',
          'Test APIs with tools like Postman'
        ]
      },
      {
        title: 'Database Integration',
        description: 'Connect your Node.js applications to databases.',
        duration: '1 week',
        topics: ['MongoDB', 'Mongoose', 'SQL', 'ORMs'],
        stepNumber: 15,
        prerequisites: ['RESTful API Development'],
        learningOutcomes: [
          'Connect to MongoDB using Mongoose',
          'Design database schemas and models',
          'Perform database operations from your API'
        ]
      },
      {
        title: 'Authentication & Authorization',
        description: 'Implement user authentication and authorization in your applications.',
        duration: '1 week',
        topics: ['JWT', 'OAuth', 'Security'],
        stepNumber: 16,
        prerequisites: ['Database Integration'],
        learningOutcomes: [
          'Implement user registration and login',
          'Secure routes with JWT authentication',
          'Manage user roles and permissions'
        ]
      }
    ]
  },
  
  // Python and data science topics
  'Python': {
    sectionTitle: 'Python Programming Fundamentals',
    sectionDescription: 'Master the Python programming language for data science',
    sectionOrder: 1,
    modules: [
      {
        title: 'Python Basics',
        description: 'Learn the fundamentals of Python programming.',
        duration: '1 week',
        topics: ['Python Syntax', 'Data Types', 'Control Flow'],
        stepNumber: 1,
        learningOutcomes: [
          'Write and execute basic Python code',
          'Understand Python data types and variables',
          'Implement control flow with conditionals and loops'
        ]
      },
      {
        title: 'Python Data Structures',
        description: 'Master essential data structures in Python.',
        duration: '1 week',
        topics: ['Lists', 'Dictionaries', 'Sets', 'Tuples'],
        stepNumber: 2,
        prerequisites: ['Python Basics'],
        learningOutcomes: [
          'Work with lists, dictionaries, sets, and tuples',
          'Choose the appropriate data structure for different scenarios',
          'Perform operations on collections of data'
        ]
      },
      {
        title: 'Functions and Modules',
        description: 'Learn to organize code with functions and modules.',
        duration: '1 week',
        topics: ['Functions', 'Modules', 'Packages'],
        stepNumber: 3,
        prerequisites: ['Python Data Structures'],
        learningOutcomes: [
          'Create and use functions with parameters and return values',
          'Import and use modules from the standard library',
          'Organize code into reusable modules'
        ]
      },
      {
        title: 'Object-Oriented Python',
        description: 'Master object-oriented programming in Python.',
        duration: '1 week',
        topics: ['Classes', 'Objects', 'Inheritance', 'Polymorphism'],
        stepNumber: 4,
        prerequisites: ['Functions and Modules'],
        learningOutcomes: [
          'Design and implement classes',
          'Use inheritance to create class hierarchies',
          'Apply OOP principles to solve problems'
        ]
      }
    ]
  },
  'Data Science': {
    sectionTitle: 'Data Analysis and Visualization',
    sectionDescription: 'Learn to analyze and visualize data with Python',
    sectionOrder: 2,
    modules: [
      {
        title: 'NumPy Fundamentals',
        description: 'Learn to work with numerical data using NumPy.',
        duration: '1 week',
        topics: ['NumPy', 'Arrays', 'Numerical Computing'],
        stepNumber: 5,
        prerequisites: ['Python Data Structures'],
        learningOutcomes: [
          'Create and manipulate NumPy arrays',
          'Perform efficient numerical operations',
          'Understand broadcasting and vectorization'
        ]
      },
      {
        title: 'Data Analysis with Pandas',
        description: 'Master data manipulation and analysis with Pandas.',
        duration: '2 weeks',
        topics: ['Pandas', 'DataFrames', 'Data Cleaning'],
        stepNumber: 6,
        prerequisites: ['NumPy Fundamentals'],
        learningOutcomes: [
          'Load and clean data with Pandas',
          'Perform data transformations and aggregations',
          'Handle missing data and outliers'
        ]
      },
      {
        title: 'Data Visualization',
        description: 'Create compelling visualizations to communicate insights.',
        duration: '1 week',
        topics: ['Matplotlib', 'Seaborn', 'Data Storytelling'],
        stepNumber: 7,
        prerequisites: ['Data Analysis with Pandas'],
        learningOutcomes: [
          'Create various types of plots with Matplotlib and Seaborn',
          'Design effective visualizations for different data types',
          'Build interactive dashboards with Plotly'
        ]
      },
      {
        title: 'Exploratory Data Analysis',
        description: 'Apply statistical methods to explore and understand datasets.',
        duration: '1 week',
        topics: ['EDA', 'Statistical Analysis', 'Hypothesis Testing'],
        stepNumber: 8,
        prerequisites: ['Data Visualization'],
        learningOutcomes: [
          'Conduct comprehensive exploratory data analysis',
          'Apply statistical methods to understand data distributions',
          'Test hypotheses and draw conclusions from data'
        ]
      }
    ]
  },
  'Machine Learning': {
    sectionTitle: 'Machine Learning Fundamentals',
    sectionDescription: 'Build your foundation in machine learning algorithms and techniques',
    sectionOrder: 3,
    modules: [
      {
        title: 'Introduction to Machine Learning',
        description: 'Learn the core concepts and workflow of machine learning.',
        duration: '1 week',
        topics: ['ML Concepts', 'Supervised Learning', 'Unsupervised Learning'],
        stepNumber: 9,
        prerequisites: ['Data Analysis with Pandas', 'Exploratory Data Analysis'],
        learningOutcomes: [
          'Understand the machine learning workflow',
          'Differentiate between supervised and unsupervised learning',
          'Apply feature engineering techniques'
        ]
      },
      {
        title: 'Supervised Learning Algorithms',
        description: 'Master common supervised learning algorithms.',
        duration: '2 weeks',
        topics: ['Regression', 'Classification', 'Decision Trees', 'Random Forests'],
        stepNumber: 10,
        prerequisites: ['Introduction to Machine Learning'],
        learningOutcomes: [
          'Implement linear and logistic regression models',
          'Build and evaluate decision trees and random forests',
          'Apply k-nearest neighbors and support vector machines'
        ]
      },
      {
        title: 'Unsupervised Learning',
        description: 'Explore clustering and dimensionality reduction techniques.',
        duration: '1 week',
        topics: ['Clustering', 'K-means', 'PCA', 'Dimensionality Reduction'],
        stepNumber: 11,
        prerequisites: ['Supervised Learning Algorithms'],
        learningOutcomes: [
          'Apply k-means and hierarchical clustering',
          'Reduce dimensions with PCA',
          'Identify patterns in unlabeled data'
        ]
      },
      {
        title: 'Model Evaluation and Tuning',
        description: 'Learn techniques to evaluate and optimize machine learning models.',
        duration: '1 week',
        topics: ['Cross-validation', 'Hyperparameter Tuning', 'Model Selection'],
        stepNumber: 12,
        prerequisites: ['Supervised Learning Algorithms', 'Unsupervised Learning'],
        learningOutcomes: [
          'Evaluate models using appropriate metrics',
          'Implement cross-validation techniques',
          'Tune hyperparameters to optimize model performance'
        ]
      },
      {
        title: 'ML Project: End-to-End Implementation',
        description: 'Build a complete machine learning solution to a real-world problem.',
        duration: '2 weeks',
        topics: ['Project', 'ML Pipeline', 'Deployment'],
        stepNumber: 13,
        prerequisites: ['Model Evaluation and Tuning'],
        learningOutcomes: [
          'Develop a complete machine learning pipeline',
          'Implement feature engineering and selection',
          'Deploy and monitor a machine learning model'
        ]
      }
    ]
  },
  'AI': {
    sectionTitle: 'Advanced AI and Deep Learning',
    sectionDescription: 'Explore cutting-edge AI technologies including deep learning',
    sectionOrder: 4,
    modules: [
      {
        title: 'Neural Networks Fundamentals',
        description: 'Learn the basics of neural networks and deep learning.',
        duration: '1 week',
        topics: ['Neural Networks', 'Backpropagation', 'Activation Functions'],
        stepNumber: 14,
        prerequisites: ['Supervised Learning Algorithms'],
        learningOutcomes: [
          'Understand neural network architecture',
          'Implement forward and backward propagation',
          'Apply various activation functions'
        ]
      },
      {
        title: 'Deep Learning with TensorFlow/PyTorch',
        description: 'Build and train deep learning models with popular frameworks.',
        duration: '2 weeks',
        topics: ['TensorFlow', 'PyTorch', 'Model Training'],
        stepNumber: 15,
        prerequisites: ['Neural Networks Fundamentals'],
        learningOutcomes: [
          'Set up a deep learning environment',
          'Build neural networks with TensorFlow or PyTorch',
          'Train and evaluate deep learning models'
        ]
      },
      {
        title: 'Computer Vision',
        description: 'Apply deep learning to image recognition and processing tasks.',
        duration: '1 week',
        topics: ['CNNs', 'Image Recognition', 'Object Detection'],
        stepNumber: 16,
        prerequisites: ['Deep Learning with TensorFlow/PyTorch'],
        learningOutcomes: [
          'Build and train convolutional neural networks',
          'Implement image classification systems',
          'Apply transfer learning with pre-trained models'
        ]
      },
      {
        title: 'Natural Language Processing',
        description: 'Process and analyze text data with machine learning.',
        duration: '1 week',
        topics: ['NLP', 'Text Processing', 'Word Embeddings', 'Transformers'],
        stepNumber: 17,
        prerequisites: ['Deep Learning with TensorFlow/PyTorch'],
        learningOutcomes: [
          'Preprocess and analyze text data',
          'Implement word embeddings and language models',
          'Build systems for text classification and generation'
        ]
      },
      {
        title: 'AI Ethics and Responsible AI',
        description: 'Explore ethical considerations in AI development and deployment.',
        duration: '1 week',
        topics: ['AI Ethics', 'Bias in AI', 'Responsible AI'],
        stepNumber: 18,
        prerequisites: ['Computer Vision', 'Natural Language Processing'],
        learningOutcomes: [
          'Identify ethical issues in AI applications',
          'Apply techniques to detect and mitigate bias',
          'Develop AI systems with fairness and transparency'
        ]
      }
    ]
  },
};

// Default sections with improved structure
const defaultSections = [
  {
    id: 'section1',
    title: 'Course Fundamentals',
    description: 'Build your foundation in this subject',
    order: 1,
    modules: [
      {
        id: 'module1-1',
        title: 'Introduction to the Subject',
        description: 'Get familiar with the basic concepts and terminology of this field.',
        duration: '1 week',
        topics: ['Fundamentals', 'Terminology', 'Overview'],
        completed: false,
        stepNumber: 1,
        learningOutcomes: [
          'Understand the core concepts of the subject',
          'Identify key terminology and principles',
          'Recognize the importance and applications of this field'
        ]
      },
      {
        id: 'module1-2',
        title: 'Core Principles and Methodology',
        description: 'Learn the fundamental principles and methodologies that form the basis of this field.',
        duration: '1 week',
        topics: ['Principles', 'Methodologies', 'Best Practices'],
        completed: false,
        stepNumber: 2,
        prerequisites: ['Introduction to the Subject'],
        learningOutcomes: [
          'Apply core principles to solve basic problems',
          'Follow standard methodologies in your approach',
          'Implement best practices in your work'
        ]
      },
      {
        id: 'module1-3',
        title: 'Tools and Technologies',
        description: 'Become familiar with the essential tools and technologies used in this field.',
        duration: '1 week',
        topics: ['Tools', 'Software', 'Environments'],
        completed: false,
        stepNumber: 3,
        prerequisites: ['Core Principles and Methodology'],
        learningOutcomes: [
          'Set up your working environment with the right tools',
          'Use industry-standard software and platforms',
          'Evaluate and select appropriate tools for specific tasks'
        ]
      }
    ]
  },
  {
    id: 'section2',
    title: 'Intermediate Concepts',
    description: 'Deepen your understanding with more advanced concepts',
    order: 2,
    modules: [
      {
        id: 'module2-1',
        title: 'Advanced Techniques',
        description: 'Learn more sophisticated techniques and approaches in this field.',
        duration: '2 weeks',
        topics: ['Advanced Methods', 'Problem Solving', 'Efficiency'],
        completed: false,
        stepNumber: 4,
        prerequisites: ['Tools and Technologies'],
        learningOutcomes: [
          'Apply advanced techniques to complex problems',
          'Optimize your approach for efficiency',
          'Combine multiple methods to create effective solutions'
        ]
      },
      {
        id: 'module2-2',
        title: 'Industry Standards and Patterns',
        description: 'Understand established standards and patterns used by professionals.',
        duration: '1 week',
        topics: ['Industry Standards', 'Patterns', 'Conventions'],
        completed: false,
        stepNumber: 5,
        prerequisites: ['Advanced Techniques'],
        learningOutcomes: [
          'Follow industry standards in your work',
          'Implement common patterns effectively',
          'Understand the reasoning behind established conventions'
        ]
      },
      {
        id: 'module2-3',
        title: 'Problem Analysis and Troubleshooting',
        description: 'Develop skills in analyzing problems and debugging solutions.',
        duration: '1 week',
        topics: ['Problem Analysis', 'Troubleshooting', 'Debugging'],
        completed: false,
        stepNumber: 6,
        prerequisites: ['Industry Standards and Patterns'],
        learningOutcomes: [
          'Analyze complex problems methodically',
          'Apply systematic troubleshooting approaches',
          'Debug and resolve issues efficiently'
        ]
      }
    ]
  },
  {
    id: 'section3',
    title: 'Practical Applications',
    description: 'Apply your knowledge to real-world scenarios',
    order: 3,
    modules: [
      {
        id: 'module3-1',
        title: 'Case Studies and Examples',
        description: 'Learn from real-world examples and case studies in this field.',
        duration: '1 week',
        topics: ['Case Studies', 'Real-world Examples', 'Analysis'],
        completed: false,
        stepNumber: 7,
        prerequisites: ['Problem Analysis and Troubleshooting'],
        learningOutcomes: [
          'Analyze real-world case studies',
          'Extract principles from successful examples',
          'Apply lessons learned to your own projects'
        ]
      },
      {
        id: 'module3-2',
        title: 'Applied Project: Fundamentals',
        description: 'Begin working on a practical project applying the basics you\'ve learned.',
        duration: '1 week',
        topics: ['Project Planning', 'Implementation', 'Basic Application'],
        completed: false,
        stepNumber: 8,
        prerequisites: ['Case Studies and Examples'],
        learningOutcomes: [
          'Plan a project from concept to implementation',
          'Apply fundamental concepts in a practical context',
          'Document your process and decisions'
        ]
      },
      {
        id: 'module3-3',
        title: 'Applied Project: Advanced Features',
        description: 'Enhance your project with more advanced features and optimizations.',
        duration: '2 weeks',
        topics: ['Advanced Implementation', 'Optimization', 'Complex Features'],
        completed: false,
        stepNumber: 9,
        prerequisites: ['Applied Project: Fundamentals'],
        learningOutcomes: [
          'Implement advanced features in your project',
          'Optimize performance and user experience',
          'Handle edge cases and exceptional conditions'
        ]
      }
    ]
  }
];

// Helper function to parse duration strings like "2 weeks" into hours
function parseDurationToHours(duration: string): number {
  const match = duration.match(/(\d+(?:\.\d+)?)\s*(week|weeks|day|days|hour|hours)/i);
  if (!match) return 10; // Default to 10 hours if not parseable
  
  const value = parseFloat(match[1]);
  const unit = match[2].toLowerCase();
  
  if (unit === 'week' || unit === 'weeks') {
    return value * 20; // Assume 20 hours per week as the standard
  } else if (unit === 'day' || unit === 'days') {
    return value * 4; // Assume 4 hours per day
  } else {
    return value; // Already in hours
  }
}

// Helper function to format hours into weeks/days
function formatDuration(hours: number, hoursPerWeek: number): string {
  if (hours < hoursPerWeek) {
    // Less than a week
    const days = Math.ceil(hours / (hoursPerWeek / 5)); // Assuming 5 working days per week
    return `${days} day${days !== 1 ? 's' : ''}`;
  } else {
    // Calculate weeks, round to 0.5 weeks for better readability
    const weeks = Math.round(hours / hoursPerWeek * 2) / 2;
    return `${weeks} week${weeks !== 1 ? 's' : ''}`;
  }
}

export function generateRoadmapFromCourse(course: Course, hoursPerWeek: number = 10): Roadmap {
  console.log("Generating roadmap for:", course.title, "with topics:", course.topics);
  
  // Track sections to be included in the roadmap
  const sections: Record<string, RoadmapSection> = {};
  
  // Process each topic in the course and add relevant section/modules
  course.topics.forEach(topic => {
    const mapping = topicMappings[topic];
    
    if (mapping) {
      // If a section for this title doesn't exist yet, create it
      if (!sections[mapping.sectionTitle]) {
        sections[mapping.sectionTitle] = {
          id: `section-${Object.keys(sections).length + 1}`,
          title: mapping.sectionTitle,
          description: mapping.sectionDescription,
          modules: [],
          order: mapping.sectionOrder
        };
      }
      
      // Add each module to the section (keep original step numbers for sorting)
      mapping.modules.forEach(moduleTemplate => {
        // Generate a unique ID for this module
        const moduleId = `module-${sections[mapping.sectionTitle].modules.length + 1}-${Object.keys(sections).length}`;
        
        // Parse the original duration to hours
        const originalDuration = moduleTemplate.duration || '1 week';
        const hoursRequired = parseDurationToHours(originalDuration);
        
        // Calculate new duration based on user's hours per week
        const adjustedDuration = formatDuration(hoursRequired, hoursPerWeek);
        
        // Add module with original step number for now (we'll renumber them below)
        sections[mapping.sectionTitle].modules.push({
          id: moduleId,
          title: moduleTemplate.title || 'Module',
          description: moduleTemplate.description || 'Module description',
          duration: adjustedDuration,
          topics: moduleTemplate.topics || [topic],
          completed: false,
          stepNumber: moduleTemplate.stepNumber || 0,
          prerequisites: moduleTemplate.prerequisites || [],
          learningOutcomes: moduleTemplate.learningOutcomes || [
            'Understand core concepts of this module',
            'Apply techniques learned to practical problems',
            'Build skills needed for subsequent modules'
          ]
        });
      });
    }
  });
  
  // If no sections were added, use default sections
  let finalSections: RoadmapSection[] = [];
  if (Object.keys(sections).length > 0) {
    // Sort sections by their order
    finalSections = Object.values(sections).sort((a, b) => a.order - b.order);
    
    // For each section, sort modules by their original step number
    finalSections.forEach(section => {
      section.modules.sort((a, b) => (a.stepNumber || 0) - (b.stepNumber || 0));
    });
  } else {
    // Use default sections with adjusted durations
    finalSections = JSON.parse(JSON.stringify(defaultSections));
    
    // Adjust durations for default sections
    finalSections.forEach(section => {
      section.modules.forEach(module => {
        const hoursRequired = parseDurationToHours(module.duration);
        module.duration = formatDuration(hoursRequired, hoursPerWeek);
      });
    });
  }
  
  // Add a capstone project section as the final step
  const capstoneSection: RoadmapSection = {
    id: `section-${finalSections.length + 1}`,
    title: 'Capstone Project',
    description: 'Apply everything you\'ve learned to a comprehensive final project',
    order: finalSections.length + 1,
    modules: [{
      id: `module-capstone-1`,
      title: `${course.title} Final Capstone Project`,
      description: 'Design and build a comprehensive project that demonstrates mastery of all the skills and concepts learned throughout the course.',
      duration: formatDuration(parseDurationToHours('2-3 weeks'), hoursPerWeek),
      topics: ['Project', 'Portfolio', 'Practical Application'],
      completed: false,
      stepNumber: 999, // High number to ensure it sorts to the end
      prerequisites: ['All previous modules'],
      learningOutcomes: [
        'Plan and execute a complex project from start to finish',
        'Integrate multiple technologies and concepts learned throughout the course',
        'Create a portfolio-worthy project that demonstrates your skills',
        'Present and document your work professionally'
      ]
    }]
  };
  
  finalSections.push(capstoneSection);
  
  // Now reassign step numbers sequentially starting from 1
  let stepCounter = 1;
  
  // Renumber modules across all sections in order
  finalSections.forEach(section => {
    section.modules.forEach(module => {
      module.stepNumber = stepCounter++;
    });
  });
  
  // Calculate total steps
  const totalSteps = stepCounter - 1;
  
  // Calculate total estimated completion time based on all modules
  let totalHours = 0;
  finalSections.forEach(section => {
    section.modules.forEach(module => {
      totalHours += parseDurationToHours(module.duration);
    });
  });
  
  const estimatedCompletionStr = formatDuration(totalHours, hoursPerWeek);
  
  // Create the complete roadmap
  return {
    courseName: course.title,
    courseDescription: course.description,
    estimatedCompletion: estimatedCompletionStr,
    sections: finalSections,
    totalSteps,
    hoursPerWeek
  };
} 