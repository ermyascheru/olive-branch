import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";

import { Btn } from "../components/Layout";
import { Art } from "../components/Art";
import { Process, CTA } from "../components/Sections";
import { Services } from "../pages/Services";
import { Work } from "../pages/Portfolio";
import { About } from "../pages/About";
import { Vision } from "../pages/Vision";
export function Home() {
  return (
    <>
      <section className="intro">
        <Art name="hero" />
        <div>
          <small>Digital Marketing · Creative Media · Storytelling</small>
          <h1>
            We turn ideas
            <br />
            into meaningful
            <br />
            <em>experiences.</em>
          </h1>
          <blockquote>
            “But I am like a green olive tree in the house of God: I trust in
            the mercy of God for ever and ever.”<cite>Psalm 52:8 · KJV</cite>
          </blockquote>
          <p>
            Olive Branch is a creative and digital marketing agency helping
            brands grow through strategy, design, and storytelling.
          </p>
          <div className="actions">
            <Btn to="/work">Explore Our Work</Btn>
            <Link className="outline" to="/about">
              About Us
            </Link>
          </div>
        </div>
        <a className="scroll" href="#services">
          <ArrowDown size={24} /> Scroll to explore
        </a>
      </section>
      <Services compact />
      <Work compact />
      <About compact />
      <Vision compact />
      <Process />
      <CTA />
    </>
  );
}
