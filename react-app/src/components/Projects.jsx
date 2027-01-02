import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "MOCKSTAR: AI Mock Interview Platform",
    image: "/mockstar.png",
    text: "An app that creates interview questions from your resume and gives feedback on your spoken answers and body language.",
    role: "Gemini feedback synthesis, testing and deployment (team of 3)",
    tech: "Next.js, FastAPI, Python, Supabase, Gemini, MediaPipe",
    link: "https://github.com/aryanassit/MOCKSTAR",
  },
  {
    title: "NeuroTrade AI: Stock Sentiment and Price Prediction",
    image: "/neurotrade.png",
    text: "A dashboard that combines stock price forecasting with sentiment analysis of news headlines.",
    tech: "React, FastAPI, Python, TensorFlow, FinBERT, MongoDB",
    link: "https://github.com/Aman-Code31/NeuroTrade-AI",
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </section>
  );
}