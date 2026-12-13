export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  image: string; 
  live: string;
  repo: string;
  featured?: boolean;
}


export const projects: Project[] = [
  {
    id: "questify",
    title: "Questify",
    featured: true,
    tagline: "Turning learning into an AI-powered gamified adventure.",
    description: "An AI-powered learning platform that transforms uploaded course materials into interactive learning experiences through source-grounded Q&A, quizzes, flashcards and gamified progression.",
    tags: ["React", "Typescript" ,"Python", "RAG", "LangGraph", "Generative AI", "Gamification", "Tailwind CSS"],
    image: "/projects/questify_preview.png",
    live: "https://questify.duckdns.org",
    repo: "https://github.com/Masked-peculiarity/Questify"
  },
  {
    id: "noteaze",
    title: "NoTeAzE",
    tagline: "Your browser, your notes, your workspace.",
    description: "A Chrome extension for contextual note-taking that lets users create, organize and search notes directly against webpages, with drawing annotations, captions and a centralized notes dashboard.",
    tags: ["JavaScript", "Chrome Extensions", "Browser APIs", "DOM Manipulation", "Frontend Development", "HTML", "CSS"],
    image: "/projects/noteaze_preview.png",
    live: "https://github.com/Masked-peculiarity/NoTeAzE",
    repo: "https://github.com/Masked-peculiarity/NoTeAzE"
  },
  {
    id: "energen-ai",
    title: "ENERGEN-AI",
    tagline: "Making household energy consumption intelligent and explainable.",
    description: "An AI-powered residential energy intelligence platform combining consumption forecasting, anomaly detection, electricity bill analysis and corrective RAG to deliver actionable energy-saving insights.",
    tags: ["Python", "React", "FastAPI", "Typescript", "Machine Learning", "RAG", "LangGraph"],
    image: "/projects/EnergenAI_preview.png",
    live: "#",
    repo: "https://github.com/Masked-peculiarity/EnerGenAI"
  },
  {
    id: "dorsalhandvein",
    title: "Dorsal Hand Vein Classification Pipeline",
    tagline: "Exploring biometric recognition through thermal imaging and deep learning.",
    description: "A biometric classification pipeline exploring dorsal hand vein recognition using thermal image reconstruction and machine learning, with cross-dataset evaluation of traditional classifiers and deep learning architectures.",
    tags: ["Python", "PyTorch", "Google Collab", "Computer Vision", "Thermal Imaging", "Deep Learning", "NumPy", "Matplotlib"],
    image: "/projects/Dorsal_hand_vein_Classification.png",
    live: "https://github.com/Masked-peculiarity/NIR_DorsalHandVein_Classification",
    repo: "https://github.com/Masked-peculiarity/NIR_DorsalHandVein_Classification"
  },
  {
    id: "github",
    title: "GITHUB",
    tagline: "Explore more of my work.",
    description: "Collection of projects, technical experiments, problem-solving implementations and ongoing development work.",
    tags: ["Open Source", "Software Development", "AI/ML"],
    image: "/projects/github_preview.png",
    live: "#",
    repo: "https://github.com/Masked-peculiarity?tab=repositories"
  },
];
