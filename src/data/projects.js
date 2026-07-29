import finmate from "../assets/projects/finmate.png";
import consent from "../assets/projects/consent.png";

export const projects = [
  {
    title: "FinMate AI",
    description:
      "AI-powered personal finance platform with analytics, budgeting, authentication and Gemini AI integration.",
    image: finmate,
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind",
      "Gemini AI",
    ],
    github: "#",
    live: "#",
    featured: true,
  },

  {
    title: "Skin Cancer Detection",
    description:
      "Deep learning application that classifies skin diseases using image processing and CNN models.",
    image: null,
    tech: [
      "Python",
      "TensorFlow",
      "OpenCV",
      "Flask",
    ],
    github: "#",
    live: "#",
  },

  {
    title: "Consent Management System",
    description:
      "Secure consent dashboard for managing user permissions using React and MongoDB.",
    image: consent,
    tech: [
      "React",
      "Express",
      "MongoDB",
      "Firebase",
    ],
    github: "#",
    live: "#",
  },
];