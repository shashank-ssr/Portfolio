
export const projects = [
  {
    id: "shopsphere",
    title: "ShopSphere",
    subtitle: "AI-Powered E-commerce Platform",
    category: "Full-Stack Application",
    description:
      "An ambitious full-stack e-commerce platform being developed with the MERN stack, featuring modern frontend architecture, centralized state management and secure backend infrastructure.",
    longDescription:
      "ShopSphere is an ongoing project focused on building a production-oriented e-commerce platform. The application uses React for the frontend, Node.js and Express for backend services, and MongoDB for data persistence. Redux Toolkit is used for centralized state management. AI-powered shopping assistance and product recommendations are planned as part of its development roadmap.",
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "Tailwind CSS",
      "JWT",
      "Zod"
    ],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
    github: "https://github.com/shashank-ssr/ShopSphere",
    demo: "#",
    featured: true,
    status: "In Progress",
    features: [
      "React-based frontend with Vite",
      "Centralized state management using Redux Toolkit",
      "REST API infrastructure with Express.js",
      "MongoDB integration using Mongoose",
      "Backend security and validation setup",
      "Planned AI-powered shopping assistance"
    ],
    architecture:
      "React and Redux Toolkit frontend communicating with an Express.js backend, with MongoDB persistence through Mongoose."
  },

  {
    id: "resumecraft",
    title: "ResumeCraft",
    subtitle: "AI-Powered Resume Builder",
    category: "Full-Stack Application",
    description:
      "A web-based resume builder that helps job seekers create professional resumes using customizable templates, dynamic editing, AI-assisted generation and PDF export.",
    longDescription:
      "ResumeCraft is a full-stack application built to simplify resume creation. Users can edit personal information, education, experience, projects, skills and other resume sections. The application offers multiple resume templates, preview functionality and PDF export. Google Gemini API is integrated through backend services for AI-assisted resume generation.",
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Gemini API",
      "jsPDF",
      "html2canvas"
    ],
    image:
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1000&q=80",
    github: "https://github.com/shashank-ssr/ResumeCraft",
    demo: "https://resume-craftt.vercel.app/",
    featured: true,
    status: "Completed",
    features: [
      "Dynamic resume editing and section management",
      "Multiple customizable resume templates",
      "AI-assisted resume generation using Gemini API",
      "Live resume preview",
      "PDF export using jsPDF and html2canvas",
      "Dedicated sections for education, experience, skills and projects"
    ],
    architecture:
      "React and Vite frontend connected to an Express.js backend with MongoDB and Google Gemini API integration."
  },

  {
    id: "careplus",
    title: "CarePlus",
    subtitle: "Healthcare Management System",
    category: "Full-Stack Application",
    description:
      "A healthcare management platform designed to streamline patient management, doctor administration, appointment scheduling and hospital operations.",
    longDescription:
      "CarePlus is a full-stack healthcare application built using React.js and Python Flask. It provides dedicated workflows for patients, doctors, hospital administrators and staff. The system uses MongoDB for data management, JWT-based authentication and role-based access control to support different user responsibilities.",
    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Python",
      "Flask",
      "MongoDB",
      "JWT",
      "Cloudinary"
    ],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80",
    github: "https://github.com/shashank-ssr/Careplus",
    demo: "#",
    featured: true,
    status: "Completed",
    features: [
      "Patient registration and profile management",
      "Doctor registration and management",
      "Appointment booking and tracking",
      "Role-based authentication and authorization",
      "Staff attendance and leave management",
      "Cloudinary integration for image storage"
    ],
    architecture:
      "React frontend communicating with Python Flask REST APIs, using MongoDB for persistence and JWT for authentication."
  },

  {
    id: "rakthsethu".replace(" ", ""),
    title: "RakthSethu",
    subtitle: "Blood Bank Management System",
    category: "Full-Stack Application",
    description:
      "A blood bank management platform connecting blood donors, hospitals and recipients through donor registration, hospital management and blood request workflows.",
    longDescription:
      "RakthSethu is a full-stack blood bank management system developed as an academic project. It consists of a public-facing website and a separate administrative dashboard, supported by independent backend services. The application uses MongoDB Atlas for data storage and provides administrative functionality for managing donors, hospitals, blood requests and contact submissions.",
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "REST APIs",
      "bcryptjs"
    ],
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1000&q=80",
    github: "https://github.com/shashank-ssr/Blood-Bank-Management-System",
    demo: "https://blood-bank-management-system-steel-ten.vercel.app/",
    featured: true,
    status: "Completed",
    features: [
      "Donor registration and management",
      "Hospital information and management",
      "Blood request management",
      "Separate administrative dashboard",
      "Administrative authentication and password hashing",
      "Independent frontend and backend deployments"
    ],
    architecture:
      "Two React frontend applications supported by separate Node.js and Express.js backend services, connected to MongoDB Atlas."
  }
];
