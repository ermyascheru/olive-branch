import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  PenTool,
  SquarePlay,
  Megaphone,
  Lightbulb,
} from "lucide-react";
import { titles, services, projectIds, projects } from "../data/content";
import { Btn } from "../components/Layout";
import { Art } from "../components/Art";
import { Process } from "../components/Sections";
export const icons = [
  ChartNoAxesCombined,
  PenTool,
  SquarePlay,
  Megaphone,
  Lightbulb,
];
export function Services({ compact = false }) {
  const Heading = compact ? "h2" : "h1";
  return (
    <>
      <section id="services">
        <Art name="slate" />
        <small>Our Services</small>
        <Heading className="pageTitle">
          Creative Solutions
          <br />
          for a <i>Growing World.</i>
        </Heading>
      </section>
      <section className="light cards">
        {services.map(([desc, items, benefit, id], i) => {
          const Icon = icons[i];
          return (
            <article key={i}>
              <Icon />
              <h3>{titles[i]}</h3>
              <p>{desc}</p>
              {compact ? (
                <Link aria-label={titles[i]} to={"/services#s" + i}>
                  <ArrowUpRight />
                </Link>
              ) : (
                <details id={"s" + i}>
                  <summary>What’s included</summary>
                  <p>{items}</p>
                  <p>{benefit}</p>
                  <Link to={"/work/" + id}>
                    {projects[projectIds.indexOf(+id)][0]} ↗
                  </Link>
                  <p>
                    <Link to={"/contact?service=" + i}>Inquire ↗</Link>
                  </p>
                </details>
              )}
            </article>
          );
        })}
      </section>
      {!compact && (
        <>
          <Process />
          <section>
            <h2>Common questions</h2>
            <details>
              <summary>How do we start?</summary>Send a short brief with your
              audience, timeline and goals. We’ll discuss the scope before
              preparing a quote.
            </details>
            <details>
              <summary>Can we combine services?</summary>Yes. We can plan a
              brand identity, production and rollout together.
            </details>
            <Btn>Request a quotation</Btn>
          </section>
        </>
      )}
    </>
  );
}
