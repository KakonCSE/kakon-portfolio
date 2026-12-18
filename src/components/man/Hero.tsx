import { FIGLET_KAKON, FIGLET_RAY } from "@/content/figlet";
import { person } from "@/content/site";
import { CommandLineButton } from "@/components/shell/ShellButtons";
import Figlet from "./Figlet";

export default function Hero() {
  return (
    <header className="hero" aria-labelledby="hero-title">
      <p className="prompt" aria-hidden="true">
        <span className="ps">$</span> <span className="typed">man kakon_ray</span>
        <span className="caret" />
      </p>

      <div className="hero-reveal">
        <div className="figlet" aria-hidden="true">
          <Figlet art={FIGLET_KAKON} id="fg-kakon" />
          <Figlet art={FIGLET_RAY} id="fg-ray" />
        </div>

        <h1 id="hero-title" className="hero-title">
          <span className="sr-only">{person.name}, </span>
          {person.title}
        </h1>

        <div className="positioning">
          <ul aria-label="Focus areas">
            {person.positioning.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <p className="tagline">
          “{person.tagline}”
        </p>

        <p className="intro">{person.intro}</p>

        <div className="cta">
          <a className="btn btn-primary" href="#projects">
            <span className="k">--projects</span>
          </a>
          <a className="btn" href="#history">
            <span className="k">--history</span>
          </a>
          <a className="btn" href="#certifications">
            <span className="k">--certifications</span>
          </a>
          <a className="btn" href="#contact">
            <span className="k">--contact</span>
          </a>
          <CommandLineButton className="btn btn-ghost">
            <kbd aria-hidden="true">/</kbd> command line
          </CommandLineButton>
        </div>
      </div>
    </header>
  );
}
