export const projects = [
  {
    id: "resumecraft",
    title: "ResumeCraft",
    subtitle: "Modern AI-Assisted Resume Builder",
    category: "Full-Stack Application",
    description: "An intuitive web application designed to help job seekers create ATS-friendly, professionally styled resumes with real-time preview and customization options.",
    longDescription: "ResumeCraft is a full-stack resume crafting platform that streamlines resume creation. Users can choose from structured templates, enter work experience and education, preview live output, and export cleanly formatted PDF documents.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1000&q=80",
    github: "https://github.com/shashank-ssr5",
    demo: "#",
    featured: true,
    status: "In Active Development",
    features: [
      "Dynamic ATS-optimized resume template engine",
      "Real-time interactive resume document preview",
      "Customizable section ordering & skill categorization",
      "Export directly to clean PDF formatting",
      "User profile management and saved resume state"
    ],
    architecture: "Built using MERN stack (MongoDB, Express, React, Node.js) with client-side state management and RESTful backend APIs."
  },
  {
    id: "campushire",
    title: "CampusHire",
    subtitle: "Campus Placement & Recruitment Portal",
    category: "Full-Stack Application",
    description: "A recruitment portal connecting student job applicants with campus recruiters, simplifying job drives, applications, and status tracking.",
    longDescription: "CampusHire provides an end-to-end placement ecosystem for universities. It enables recruiters to post job opportunities, students to manage profiles and apply, and placement officers to track recruitment drive statistics.",
    technologies: ["React.js", "JavaScript", "Express.js", "MongoDB", "CSS3"],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
    github: "https://github.com/shashank-ssr5",
    demo: "#",
    featured: true,
    status: "In Active Development",
    features: [
      "Student & Recruiter dashboard management",
      "Job drive listings and application submission system",
      "Eligibility filtering and resume attachment handling",
      "Application status workflow tracking (Applied, Shortlisted, Interview)",
      "University placement coordinator analytics overview"
    ],
    architecture: "Designed with a decoupled React frontend consuming Express backend APIs with MongoDB database persistence."
  }
];
