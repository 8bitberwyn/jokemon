import { Link } from "react-router-dom";
import Home from "../assets/bg/home.png"

export default function NotFoundPage() {
  return (
    <section className="fixed inset-0 -z-10 h-screen w-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${Home})` }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>

      <Link to="/">Return to Home</Link>
    </section>
  );
}
