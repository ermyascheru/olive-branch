import { Link } from "react-router-dom";
export function NotFound() {
  return (
    <section>
      <small>404</small>
      <h1>Page not found</h1>
      <Link className="outline" to="/">
        Return home
      </Link>
    </section>
  );
}
