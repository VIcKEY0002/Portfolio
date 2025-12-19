import Typewriter from "typewriter-effect";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      {/* CONTENT */}
      <div className="hero-content">
        <h1>
          Hi, I’m <span>Prince</span>
        </h1>

        <h2>
          <Typewriter
            options={{
              strings: [
                "Frontend Developer",
                "React Developer",
                "UI / UX Enthusiast"
              ],
              autoStart: true,
              loop: true,
            }}
          />
        </h2>

        <p>
          I build modern, interactive and beautiful web experiences.
        </p>

        <button>View My Work</button>
      </div>

      {/* WAVES */}
      <div className="waves">
        <div className="wave wave1"></div>
        <div className="wave wave2"></div>
        <div className="wave wave3"></div>
      </div>

    </section>
  );
}

export default Hero;
