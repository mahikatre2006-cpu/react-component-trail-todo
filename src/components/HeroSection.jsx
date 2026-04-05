import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="hero" id="hero-section" aria-labelledby="hero-headline">
      {/* Left: Text Content */}
      <div className="hero-text">
        <p className="eyebrow" aria-label="Career-Ready Curriculum">
          Career-Ready Curriculum
        </p>

        <h1 className="hero-headline" id="hero-headline">
          LAUNCH YOUR<br />
          CODING CAREER<span className="period">.</span>
        </h1>

        <p className="hero-desc">
          Master in-demand coding skills with structured projects, expert
          mentorship, and a community that gets you hired faster.
        </p>

        <div className="hero-cta">
          <button
            className="btn-primary"
            id="hero-get-started-btn"
            type="button"
            onClick={() => document.getElementById('add-task-input')?.focus()}
          >
            Get Started <ArrowRight size={15} />
          </button>
          <button className="btn-secondary" id="hero-learn-more-btn" type="button">
            Learn more →
          </button>
        </div>
      </div>

      {/* Right: Liquid Glass Card */}
      <div className="hero-card-wrapper">
        <article className="liquid-glass-card" id="hero-glass-card">
          <p className="glass-tag">[ 2025 ]</p>
          <h2 className="glass-headline">
            Taught by{' '}
            <em>Industry</em>{' '}
            Professionals
          </h2>
          <p className="glass-desc">
            Real-world experience from engineers at Google, Meta, and top
            startups, distilled into a focused curriculum.
          </p>
          <div className="glass-stats">
            <div className="glass-stat-item">
              <span className="glass-stat-num">12k+</span>
              <span className="glass-stat-label">Students</span>
            </div>
            <div className="glass-stat-item">
              <span className="glass-stat-num">98%</span>
              <span className="glass-stat-label">Placement</span>
            </div>
            <div className="glass-stat-item">
              <span className="glass-stat-num">4.9★</span>
              <span className="glass-stat-label">Rating</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
