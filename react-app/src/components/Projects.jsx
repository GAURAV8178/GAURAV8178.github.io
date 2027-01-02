import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "MOCKSTAR: AI Mock Interview Platform",
    image: "/mockstar.png",
    text: "An app that creates interview questions from your resume and gives feedback on your spoken answers and body language.",
    role: "Gemini feedback synthesis, testing and deployment (team of 3)",
    tech: "Next.js, FastAPI, Python, Supabase, Gemini, MediaPipe",
    link: "https://github.com/aryanassit/MOCKSTAR",
        details: [
      "Upload a resume and answer tailored questions on camera.",
      "Speech and body language are analysed in parallel.",
      "An AI coach uses your past interview feedback.",
    ],
  },
  {
    title: "NeuroTrade AI: Stock Sentiment and Price Prediction",
    image: "/neurotrade.png",
    text: "A dashboard that combines stock price forecasting with sentiment analysis of news headlines.",
    tech: "React, FastAPI, Python, TensorFlow, FinBERT, MongoDB",
    link: "https://github.com/Aman-Code31/NeuroTrade-AI",
        details: [
      "An LSTM model forecasts prices from recent closing prices.",
      "FinBERT scores the sentiment of news headlines.",
      "Predictions can be saved to MongoDB.",
    ],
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