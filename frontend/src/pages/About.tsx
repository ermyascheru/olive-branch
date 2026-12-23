import { Btn } from "../components/Layout";
import { Art } from "../components/Art";
export function About({ compact = false }) {
  const Heading = compact ? "h2" : "h1";
  return (
    <section className="light story">
      <Art name="about" />
      <small>About Olive Branch</small>
      <Heading className="pageTitle">
        {compact ? (
          <>
            Rooted in purpose.
            <br />
            Growing through
            <br />
            <i>creativity.</i>
          </>
        ) : (
          <>
            A creative journey
            <br />
            with a <i>greater purpose.</i>
          </>
        )}
      </Heading>
      <p>
        We started Olive Branch in Addis Ababa to help brands tell stories that
        feel true to the people behind them.
      </p>
      <p>
        The olive branch stands for peace, hope and new beginnings. For us,
        every brief starts with listening.
      </p>
      <div className="row">
        {[
          ["Our Mission", "Create with purpose and build brands that inspire."],
          [
            "Our Values",
            "Creativity, integrity, excellence, purpose and impact.",
          ],
          ["Our Vision", "Become a leading African creative powerhouse."],
        ].map(([t, d]) => (
          <div key={t}>
            <h3>{t}</h3>
            {d}
          </div>
        ))}
      </div>
      {compact && <Btn to="/about">Our story</Btn>}
    </section>
  );
}
