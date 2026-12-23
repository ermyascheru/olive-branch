import { useState } from "react";
import { Link } from "react-router-dom";
import { projectIds, projects } from "../data/content";
export function Work({ compact = false }) {
  const [filter, set] = useState("All");
  const Heading = compact ? "h2" : "h1";
  return (
    <section>
      <small>Our Work</small>
      <Heading className="pageTitle">
        Ideas in <em>Action.</em>
      </Heading>
      <p>Explore our approach through these concept projects.</p>
      <div className="filters">
        {[
          "All",
          "Branding",
          "Digital Marketing",
          "Graphic Design",
          "Photography",
          "Video Production",
        ].map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => set(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid">
        {projects.map(([name, type, desc], index) => {
          const i = projectIds[index];
          return filter === "All" ||
            filter === type ||
            (filter === "Photography" && i === 5) ? (
            <Link key={i} to={"/work/" + i}>
              <img loading="lazy" src={"/p" + i + ".webp"} alt="" />
              <h3>{name} ↗</h3>
              {type}
              {i === 5 ? " · Photography" : ""}
              <p>{desc}</p>
            </Link>
          ) : null;
        })}
      </div>
    </section>
  );
}
