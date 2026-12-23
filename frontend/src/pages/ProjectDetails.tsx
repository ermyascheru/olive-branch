import { Link, useParams } from "react-router-dom";
import { projectIds, projects } from "../data/content";
import { CTA } from "../components/Sections";
import { NotFound } from "../pages/NotFound";
export function Case() {
  const { id } = useParams();
  const project = projects[projectIds.indexOf(Number(id))];
  if (!project || String(Number(id)) !== id) return <NotFound />;
  const Heading = "h1";
  return (
    <>
      <section className="split">
        <div>
          <Link to="/work">← Our Work</Link>
          <Heading className="pageTitle">{project[0]}</Heading>
          <small>Concept · {project[1]}</small>
          <p>{project[2]}</p>
        </div>
        <img width="100%" src={"/p" + id + ".webp"} alt={project[0]} />
      </section>
      <section className="light cards">
        {project.slice(3).map((s, i) => (
          <article key={s}>
            <h3>
              {["Objective", "Creative approach", "Deliverables", "Outcome"][i]}
            </h3>
            {s}
          </article>
        ))}
      </section>
      <CTA />
    </>
  );
}
