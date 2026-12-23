import { Btn } from "../components/Layout";
export function Process() {
  return (
    <section className="light">
      <small>Our process</small>
      <h2>How we work</h2>
      <div className="row">
        {[
          "Discover your audience",
          "Define the brief",
          "Develop concepts",
          "Produce the work",
          "Launch and measure",
        ].map((t, i) => (
          <div key={t}>
            <small>0{i + 1}</small>
            <h3>{t}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section>
      <h2>
        Let’s create <em>together.</em>
      </h2>
      <Btn>Start a project</Btn>
    </section>
  );
}
