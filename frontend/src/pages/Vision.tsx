import { Btn } from "../components/Layout";
import { Art } from "../components/Art";
export function Vision({ compact = false }) {
  const Heading = compact ? "h2" : "h1";
  return (
    <section className="story">
      <Art name={compact ? "desk" : "vision"} />
      <small>Our Vision</small>
      <Heading className="pageTitle">
        {compact ? (
          <>
            Rooted in purpose.
            <br />
            Built for <em>tomorrow.</em>
          </>
        ) : (
          <>
            Dream Bigger.
            <br />
            Create <em>Greater.</em>
          </>
        )}
      </Heading>
      <p>
        Our ambition is to build an African creative powerhouse where
        storytelling, technology, animation, and education meet.
      </p>
      {compact ? (
        <Btn to="/vision">Our Vision</Btn>
      ) : (
        <>
          <p>
            We want African storytellers to take a story from a first sketch to
            a book, a screen and a classroom. Five future divisions will support
            that journey.
          </p>
          {[
            "Animation — Animated films and series",
            "Studios — Film and video production",
            "Stories — Comics and books",
            "Education — STEM and creative learning",
            "Technology — Tools for digital creators",
          ].map((t) => (
            <p key={t}>Olive Branch {t}</p>
          ))}
        </>
      )}
    </section>
  );
}
