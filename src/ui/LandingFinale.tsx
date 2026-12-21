import { useOrbiStore } from '../core/store';
import { LEARNING_PATHS } from '../data/learningPaths';
import { CREATION_SECTION_COPY } from '../data/creationStations';
import { PROJECTS } from '../data/projects';
import { AI_TOOLS, TOOLS_DISCLAIMER } from '../data/tools';
import { HERO_CONTENT, ORBI_WAY_STEPS, ABOUT_CONTENT } from '../data/journey';
import { replayJourney, scrollToPlanet } from '../core/ScrollController';

interface LandingFinaleProps {
  isFallback?: boolean;
}

export function LandingFinale({ isFallback = false }: LandingFinaleProps) {
  const openModal = useOrbiStore((s) => s.openModal);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);

  if (!isFallback && !inLandingMode) return null;

  return (
    <div
      id="landing"
      className="stagger-in"
      style={{
        position: isFallback ? 'relative' : 'relative',
        zIndex: 30,
        minHeight: '100vh',
        background: isFallback
          ? 'radial-gradient(circle at 80% 10%, rgba(109, 63, 224, 0.25), #090817 55%)'
          : 'linear-gradient(180deg, rgba(9, 8, 23, 0.25) 0%, rgba(9, 8, 23, 0.88) 45%, rgba(9, 8, 23, 0.96) 100%)',
      }}
    >
      {/* Sticky Glass Nav */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          height: '74px',
          background: 'rgba(9, 8, 23, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--stroke)',
        }}
      >
        <div
          style={{
            width: 'min(1200px, calc(100% - 40px))',
            height: '100%',
            margin: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <a
            href="#hero"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '22px',
              color: '#2BB8F0',
            }}
          >
            <span
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                border: '4px solid #2BB8F0',
                boxShadow: '0 0 14px rgba(43,184,240,0.65)',
              }}
            />
            Orbi
          </a>

          <nav
            aria-label="Primary navigation"
            style={{ display: 'flex', gap: '20px', fontSize: '14px', fontWeight: 600, flexWrap: 'wrap' }}
          >
            <a href="#learn">Learn</a>
            <a href="#create">Create with AI</a>
            <a href="#projects">Projects</a>
            <a href="#tools">AI tools</a>
            <a href="#about">About</a>
          </nav>

          <button
            type="button"
            className="btn-primary"
            onClick={() => openModal({ type: 'lesson', path: LEARNING_PATHS[0] })}
          >
            Start learning
          </button>
        </div>
      </header>

      <main style={{ width: 'min(1200px, calc(100% - 40px))', margin: 'auto', paddingBottom: '80px' }}>
        {/* HERO */}
        <section
          id="hero"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            alignItems: 'center',
            gap: '40px',
            padding: '72px 0 56px',
          }}
        >
          <div>
            <div
              className="glass-pill"
              style={{
                display: 'inline-flex',
                padding: '7px 14px',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: '#85E6FF',
                borderColor: 'var(--stroke-cyan)',
              }}
            >
              {HERO_CONTENT.eyebrow}
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(44px, 6vw, 72px)',
                lineHeight: 1.02,
                margin: '18px 0 18px',
                letterSpacing: '-0.03em',
              }}
            >
              {HERO_CONTENT.headline}
            </h1>
            <p style={{ fontSize: '17px', lineHeight: 1.7, color: 'var(--text-muted)', maxWidth: '560px' }}>
              {HERO_CONTENT.body}
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '26px', flexWrap: 'wrap' }}>
              <a href="#learn" className="btn-primary">
                {HERO_CONTENT.primaryCta}
              </a>
              <a href="#projects" className="btn-ghost">
                {HERO_CONTENT.secondaryCta}
              </a>
            </div>
            <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', marginTop: '24px', fontSize: '13px', color: '#D8CAFF' }}>
              {HERO_CONTENT.trustPoints.map((pt) => (
                <span key={pt}>✓ {pt}</span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
              {HERO_CONTENT.chips.map((chip) => (
                <span key={chip} className="glass-pill" style={{ padding: '6px 12px', fontSize: '12px', color: 'var(--text-muted)' }}>
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', placeItems: 'center', minHeight: '340px' }}>
            {isFallback ? (
              <img
                src="/mascot/orbi-cutout.png"
                alt="Orbi the purple octopus mascot"
                style={{ maxWidth: '300px', width: '100%', height: 'auto', filter: 'drop-shadow(0 20px 40px rgba(43,184,240,0.35))' }}
              />
            ) : (
              <div style={{ height: '320px' }} aria-hidden="true" />
            )}
          </div>
        </section>

        {/* LEARNING PATHS */}
        <section id="learn" style={{ padding: '48px 0' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '34px', marginBottom: '24px' }}>
            Learning paths
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
            {LEARNING_PATHS.map((path, idx) => (
              <article key={path.id} className="glass-card" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: path.accent, textTransform: 'uppercase' }}>
                  {path.level} · {path.lessonCount} lessons
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', margin: 0 }}>{path.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.55, margin: 0, flexGrow: 1 }}>
                  {path.description}
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '6px' }}>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => openModal({ type: 'lesson', path })}
                  >
                    Start learning
                  </button>
                  {!isFallback && (
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => scrollToPlanet(idx)}
                    >
                      Fly there
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* LEARN THROUGH CREATION */}
        <section id="create" className="glass-card" style={{ padding: '32px', margin: '32px 0' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#85E6FF', letterSpacing: '0.08em' }}>
            {CREATION_SECTION_COPY.eyebrow}
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', margin: '8px 0 12px' }}>
            {CREATION_SECTION_COPY.headline}
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '680px', lineHeight: 1.6 }}>
            {CREATION_SECTION_COPY.description}
          </p>
          <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', paddingLeft: '18px', margin: '20px 0' }}>
            {CREATION_SECTION_COPY.points.map((pt) => (
              <li key={pt} style={{ lineHeight: 1.5 }}>{pt}</li>
            ))}
          </ul>
          <a href="#projects" className="btn-primary">
            {CREATION_SECTION_COPY.cta}
          </a>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ padding: '40px 0' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '34px', marginBottom: '22px' }}>
            Projects
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
            {PROJECTS.map((proj) => (
              <article key={proj.id} className="glass-card" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', margin: 0 }}>{proj.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.55, margin: 0, flexGrow: 1 }}>
                  {proj.description}
                </p>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => openModal({ type: 'project', project: proj })}
                >
                  {proj.linkedPathLabel} →
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* AI TOOLS */}
        <section id="tools" style={{ padding: '40px 0' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '34px', marginBottom: '12px' }}>
            AI tools
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '18px' }}>
            {TOOLS_DISCLAIMER}
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {AI_TOOLS.map((tool) => (
              <button
                key={tool.id}
                type="button"
                className="btn-ghost"
                onClick={() => openModal({ type: 'tool', tool })}
              >
                {tool.name}
              </button>
            ))}
          </div>
        </section>

        {/* THE ORBI WAY */}
        <section style={{ padding: '40px 0' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '34px', marginBottom: '22px' }}>
            The Orbi way
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {ORBI_WAY_STEPS.map((s) => (
              <div key={s.number} className="glass-card" style={{ padding: '20px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: s.color }}>{s.number}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', margin: '6px 0 8px' }}>{s.title}</h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT & CONTACT */}
        <section id="about" className="glass-card" style={{ padding: '32px', marginTop: '24px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '30px', margin: '0 0 10px' }}>
            {ABOUT_CONTENT.headline}
          </h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.65, maxWidth: '680px' }}>
            {ABOUT_CONTENT.body}
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '18px' }}>
            <a className="btn-primary" href={`mailto:${ABOUT_CONTENT.email}`}>
              Contact Orbi ({ABOUT_CONTENT.email}) ↗
            </a>
            {!isFallback && (
              <button type="button" className="btn-ghost" onClick={() => replayJourney()}>
                Replay the journey
              </button>
            )}
          </div>
        </section>
      </main>

      <footer
        style={{
          borderTop: '1px solid var(--stroke)',
          padding: '28px 20px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '13px',
        }}
      >
        <div>{ABOUT_CONTENT.footerTagline} · {ABOUT_CONTENT.copyright}</div>
      </footer>
    </div>
  );
}
