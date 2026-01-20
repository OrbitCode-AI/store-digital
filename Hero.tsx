import './Hero.css';

interface HeroProps {
  title?: string;
  subtitle?: string;
}

function Hero({
  title = 'Digital Products That Elevate Your Work',
  subtitle = 'Premium templates, courses, and tools designed for modern creators and professionals.'
}: HeroProps) {
  return (
    <section className="digital-hero">
      <div className="hero-glow"></div>
      <div className="hero-content">
        <div className="hero-badge">✨ New Release: Pro Templates Pack</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>

        <div className="hero-actions">
          <button className="btn-primary">Browse Products</button>
          <button className="btn-secondary">
            <span className="play-icon">▶</span>
            Watch Demo
          </button>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-value">10K+</span>
            <span className="stat-label">Downloads</span>
          </div>
          <div className="stat">
            <span className="stat-value">4.9</span>
            <span className="stat-label">Rating</span>
          </div>
          <div className="stat">
            <span className="stat-value">50+</span>
            <span className="stat-label">Products</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="floating-card card-1">
          <span className="card-icon">📁</span>
          <span>Templates</span>
        </div>
        <div className="floating-card card-2">
          <span className="card-icon">🎓</span>
          <span>Courses</span>
        </div>
        <div className="floating-card card-3">
          <span className="card-icon">🔧</span>
          <span>Tools</span>
        </div>
      </div>
    </section>
  );
}

// Default export renders component in isolation for preview
export default function HeroPreview() {
  return <Hero />;
}

export { Hero };
