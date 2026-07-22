import "./Hero.css";
import heroBg from "../assets/background.jpg";

export default function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-overlay">
        <div className="hero-card">
          <h1>This website is currently unavailable</h1>
        </div>
      </div>
    </section>
  );
}