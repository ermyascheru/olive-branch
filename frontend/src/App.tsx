import React, { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { pages, paths, projectIds, projects } from "./data/content";
import { Header, Footer } from "./components/Layout";
import { Process, CTA } from "./components/Sections";
import { Home } from "./pages/Home";
import { Services } from "./pages/Services";
import { Work } from "./pages/Portfolio";
import { Case } from "./pages/ProjectDetails";
import { About } from "./pages/About";
import { Vision } from "./pages/Vision";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";
export function App() {
  const { pathname, hash } = useLocation();
  React.useLayoutEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("entered");
          observer.unobserve(entry.target);
        }
    });
    const observe = () =>
      document
        .querySelectorAll(
          "main .art:not(.entered), main article:not(.entered), main img:not(.entered)",
        )
        .forEach((el) => observer.observe(el));
    observe();
    const changes = new MutationObserver(observe);
    changes.observe(document.querySelector("main")!, {
      childList: true,
      subtree: true,
    });
    return () => {
      changes.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const idx = paths.indexOf(pathname);
    const item = pathname.match(/^\/work\/(\d)$/)
      ? projects[projectIds.indexOf(Number(pathname.slice(-1)))]
      : undefined;
    const title =
      pages[idx] ||
      item?.[0] ||
      ({ "/privacy": "Privacy", "/terms": "Terms" } as Record<string, string>)[
        pathname
      ] ||
      "Page not found";
    document.title = title + " | Olive Branch";
    const description =
      [
        "Creative media, strategy and storytelling from Addis Ababa.",
        "Meet the people and principles behind Olive Branch.",
        "Explore our branding, social media, production and campaign services.",
        "Browse our creative portfolio and project studies.",
        "Discover our vision for African storytelling and creative education.",
        "Start a project with Olive Branch in Addis Ababa.",
      ][idx] ||
      item?.[2] ||
      title;
    document
      .querySelector("meta[name=description]")
      ?.setAttribute("content", description);
    document
      .querySelector("meta[name=robots]")
      ?.setAttribute(
        "content",
        title === "Page not found" ? "noindex" : "index,follow",
      );
    if (!hash) document.querySelector("main")?.focus({ preventScroll: true });
    const el = document.getElementById(hash.slice(1));
    if (el) {
      if (el instanceof HTMLDetailsElement) el.open = true;
      el.scrollIntoView();
    } else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header key={pathname} />
      <main id="content" tabIndex={-1} key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/about"
            element={
              <>
                <About />
                <Process />
                <CTA />
              </>
            }
          />
          <Route path="/services" element={<Services />} />
          <Route
            path="/work"
            element={
              <>
                <Work />
                <CTA />
              </>
            }
          />
          <Route path="/work/:id" element={<Case />} />
          <Route
            path="/vision"
            element={
              <>
                <Vision />
                <CTA />
              </>
            }
          />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              !["/terms", "/privacy"].includes(pathname) ? (
                <NotFound />
              ) : (
                <section>
                  <h1 className="pageTitle">
                    {pathname === "/privacy" ? "Privacy" : "Terms"}
                  </h1>
                  {pathname === "/privacy"
                    ? "We store your inquiry on our server to respond to your project request. Email us to request deletion."
                    : "Portfolio concepts illustrate our approach. Contact us to agree on scope, rights and fees before starting a project."}
                </section>
              )
            }
          />
        </Routes>
      </main>
      <Footer />{" "}
    </>
  );
}
