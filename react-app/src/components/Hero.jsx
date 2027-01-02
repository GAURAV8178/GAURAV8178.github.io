const code = `class Gaurav:
    role  = "CSE Student"
    stack = ["Python", "FastAPI",
             "React", "Next.js"]
    focus = "Full stack + AI"`;

export default function Hero() {
  return (
    <section id="hero">
      <div className="intro">
        <p className="badge">● Open to placement opportunities</p>
        <h1>Hi, I'm <span className="name">Gaurav Upadhyay</span></h1>
        <p>I build full stack and AI applications.</p>
        <div className="buttons">
          <a href="/resume.pdf" target="_blank">Resume</a>
          <a href="https://github.com/GAURAV8178" target="_blank" rel="noopener">GitHub</a>
          <a href="https://www.linkedin.com/in/gaurav-upadhyay504/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://leetcode.com/u/Gaurav817851/" target="_blank" rel="noopener">LeetCode</a>
        </div>
      </div>
      <pre className="code">{code}</pre>
    </section>
  );
}