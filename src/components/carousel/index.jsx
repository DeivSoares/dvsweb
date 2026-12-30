import { useEffect, useState } from "react";
import "./style.css";
import ProjetosData from "../projetos/projetosData";

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return undefined;

    const interval = window.setInterval(() => {
      setCurrentIndex((index) => (index + 1) % ProjetosData.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPaused, prefersReducedMotion]);

  const showPrevious = () => {
    setCurrentIndex((index) => (index === 0 ? ProjetosData.length - 1 : index - 1));
  };

  const showNext = () => {
    setCurrentIndex((index) => (index + 1) % ProjetosData.length);
  };

  const pauseOnFocus = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(true);
  };

  const resumeOnBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
  };

  return (
    <>
      <div
        className="carousel"
        role="region"
        aria-roledescription="carrossel"
        aria-label="Projetos da DvS Web"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={pauseOnFocus}
        onBlur={resumeOnBlur}
      >
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {ProjetosData.map((projeto, index) => (
            <article
              key={projeto.title}
              className="carousel-card"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${ProjetosData.length}: ${projeto.title}`}
              aria-hidden={index !== currentIndex}
              inert={index !== currentIndex}
            >
              <div className="carousel-image">
                <img src={projeto.image} alt={projeto.title} />
              </div>
              <div className="carousel-copy">
                <span className="carousel-project-index">
                  PROJETO {String(index + 1).padStart(2, "0")} / {String(ProjetosData.length).padStart(2, "0")}
                </span>
                <h4>{projeto.title}</h4>
                <p>{projeto.description}</p>
                {projeto.link !== "#" && (
                  <a
                    className="carousel-project-link"
                    href={projeto.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver projeto <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <div className="carousel-dots" role="group" aria-label="Selecionar projeto">
          {ProjetosData.map((projeto, index) => (
            <button
              key={projeto.title}
              className="carousel-dot"
              type="button"
              aria-label={`Mostrar projeto ${index + 1}: ${projeto.title}`}
              aria-current={index === currentIndex}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
        <div className="carousel-arrows">
          <button
            className="carousel-control"
            type="button"
            aria-label="Projeto anterior"
            onClick={showPrevious}
          >
            ←
          </button>
          <button
            className="carousel-control"
            type="button"
            aria-label="Próximo projeto"
            onClick={showNext}
          >
            →
          </button>
        </div>
      </div>
    </>
  );
}

export default Carousel;
