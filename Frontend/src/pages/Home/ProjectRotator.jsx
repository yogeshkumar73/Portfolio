import { useEffect, useState } from "react";
import { FEATURED_LIVE_PROJECTS } from "../../data/portfolioData";

function ProjectRotator() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimate(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % FEATURED_LIVE_PROJECTS.length);
        setAnimate(true);
      }, 200);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const current = FEATURED_LIVE_PROJECTS[index];

  return (
    <a
      href={current.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`featured-pill ${animate ? "show" : "hide"}`}
    >
      <span className="featured-pill__dot" aria-hidden="true" />
      <span className="featured-pill__label">Live Project:</span>
      <span className="featured-pill__name">{current.name}</span>
      <span aria-hidden="true">→</span>
    </a>
  );
}

export default ProjectRotator;
