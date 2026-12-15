import EcoCartLogo from "../assets/projects-imgs/Eco-Cart-logo.jpg";
import ValoraLogo from "../assets/projects-imgs/Valora-logo.png";
import CvScopeLogo from "../assets/projects-imgs/CvScope-logo.png";
import StreakForge from "../assets/projects-imgs/StreakForge-logo.png";

const projects = [
  {
    img: EcoCartLogo,
    title: "Eco-Cart",
    description:
      "Eco-Cart is a sustainability-focused product analysis platform that helps users make more environmentally conscious shopping decisions. Users can submit product URLs or upload product images to receive AI-generated sustainability ratings and discover eco-friendly alternatives. It also features an AI-powered chatbot for sustainability-related queries and integrates Firebase for storing product information, providing a more informed and sustainable shopping experience.",
    gitHub: "https://github.com/Atharv-28/eco-cart_frontend",
  },
  {
    img: ValoraLogo,
    title: "Valora",
    description:
      "Valora is an AI-powered mock interview platform designed to help users prepare for technical, HR, and hybrid interviews. Users can upload their PDF resume and job description to participate in personalized, voice-based interview sessions with adjustable difficulty levels and durations. Built with React, Node.js, Express, and Google Gemini, it also provides AI-generated performance reports, Firebase authentication, and interview history tracking.",
    gitHub: "https://github.com/Atharv-28/Valora",
  },
  {
    img: CvScopeLogo,
    title: "CvScope",
    description:
      "CVScope is a full-stack resume analysis platform that helps job seekers evaluate how well their resumes align with specific job descriptions. Users can upload PDF or DOCX resumes to receive detailed compatibility scores, identify matching and missing skills, and discover areas for improvement. Built with React and Python FastAPI, it uses Natural Language Processing (NLP), fuzzy skill matching, and TF-IDF-based text similarity to provide explainable resume evaluations, skill gap analysis, and personalized learning recommendations. The application processes data locally, ensuring that resume and job description information stays on the user's machine.",
    gitHub: "https://github.com/HA24RSH/CVScope",
  },
  {
    img: StreakForge,
    title: "StreakForge",
    description:
      "StreakForge is a full-stack habit tracking application designed to help users build consistent routines and maintain productive habits. Users can create and manage personal habits, log their daily progress, and track consecutive completion streaks to stay motivated. Built with React, TypeScript, Python Flask, and PostgreSQL, the application provides persistent data storage and prevents duplicate habit entries within a single day. Deployed using Vercel and Render, it offers a functional and accessible platform for tracking personal growth and daily consistency.",
    gitHub: "https://github.com/HA24RSH/StreakForge",
  },
];

export default projects;
