import { motion } from 'framer-motion';
import { useOrbiStore } from '../core/store';
import { LEARNING_PATHS } from '../data/learningPaths';
import { CREATION_SECTION_COPY, CREATION_STATIONS } from '../data/creationStations';
import { PROJECTS } from '../data/projects';
import { AI_TOOLS, TOOLS_DISCLAIMER } from '../data/tools';
import { ORBI_WAY_STEPS, ABOUT_CONTENT } from '../data/journey';
import { replayJourney, scrollToPlanet } from '../core/ScrollController';
import { Hero3DVisual } from './Hero3DVisual';

interface LandingFinaleProps {
  isFallback?: boolean;
}

const sectionReveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: 'easeOut' as const },
};

export function LandingFinale({ isFallback = false }: LandingFinaleProps) {
  const openModal = useOrbiStore((s) => s.openModal);
  const inLandingMode = useOrbiStore((s) => s.inLandingMode);

  if (!isFallback && !inLandingMode) return null;

  return (
    <div
      id="landing"
      style={{
        position: 'relative',
        zIndex: 30,
        minHeight: '100vh',
        backgroundColor: '#06070F',
        backgroundImage:
          'radial-gradient(circle at 82% 8%, rgba(43, 184, 240, 0.12), transparent 38%), radial-gradient(circle at 12% 35%, rgba(109, 63, 224, 0.14), transparent 42%), linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 100% 100%, 64px 64px, 64px 64px',
      }}
    >
      {/* Experience B Sticky Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          height: '76px',
          background: 'rgba(6, 7, 15, 0.84)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div
          style={{
            width: 'min(1220px, calc(100% - 40px))',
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
              color: '#F8F6FF',
            }}
          >
            <span
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                border: '4px solid #2BB8F0',
                boxShadow: '0 0 14px rgba(43,184,240,0.6)',
              }}
            />
            ORBI
          </a>

          <nav
            aria-label="Primary navigation"
            className="landing-desktop-nav"
            style={{ display: 'flex', gap: '22px', fontSize: '14px', fontWeight: 600, flexWrap: 'wrap', color: '#C7C2E0' }}
          >
            <a href="#hero">Home</a>
            <a href="#explore">Explore</a>
            <a href="#learn">Learn</a>
            <a href="#create">Create</a>
            <a href="#community">About</a>
          </nav>

          <button
            type="button"
            className="btn-primary"
            onClick={() => openModal({ type: 'lesson', path: LEARNING_PATHS[0] })}
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Compact mobile navigation strip */}
      <nav aria-label="Mobile navigation" className="landing-mobile-nav">
        <a href="#hero" className="glass-pill" style={{ padding: '6px 11px', fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>Home</a>
        <a href="#explore" className="glass-pill" style={{ padding: '6px 11px', fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>Explore</a>
        <a href="#learn" className="glass-pill" style={{ padding: '6px 11px', fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>Learn</a>
        <a href="#create" className="glass-pill" style={{ padding: '6px 11px', fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>Create</a>
        <a href="#community" className="glass-pill" style={{ padding: '6px 11px', fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>About</a>
      </nav>

      <main style={{ width: 'min(1220px, calc(100% - 40px))', margin: 'auto', paddingBottom: '96px' }}>
        {/* HERO */}
        <section
          id="hero"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            alignItems: 'center',
            gap: '48px',
            padding: '72px 0 64px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div
              className="glass-pill"
              style={{
                display: 'inline-flex',
                padding: '7px 14px',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                color: '#85E6FF',
                borderColor: 'var(--stroke-cyan)',
              }}
            >
              LEARN AI · BUILD ANYTHING
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(40px, 5.5vw, 68px)',
                lineHeight: 1.02,
                margin: '20px 0 18px',
                letterSpacing: '-0.03em',
                color: '#F8F6FF',
              }}
            >
              YOUR NEXT IDEA{' '}
              <span
                style={{
                  background: 'linear-gradient(110deg, #2BB8F0, #85E6FF 48%, #E98BC4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                STARTS HERE.
              </span>
            </h1>
            <p
              style={{
                fontSize: '17px',
                lineHeight: 1.7,
                color: 'var(--text-muted)',
                maxWidth: '540px',
              }}
            >
              An environment to explore artificial intelligence, learn new skills, experiment with
              technology and turn ideas into reality.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '28px', flexWrap: 'wrap' }}>
              <a href="#explore" className="btn-primary">
                Explore ORBI
              </a>
              <a href="#learn" className="btn-ghost">
                Discover More
              </a>
              {!isFallback && (
                <button type="button" className="btn-ghost" onClick={() => replayJourney()}>
                  Replay 3D
                </button>
              )}
            </div>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginTop: '22px', fontSize: '12.5px', color: '#D8CAFF' }}>
              <span>✓ Beginner friendly</span>
              <span>✓ Learn by creating</span>
              <span>✓ Made for students</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          >
            {isFallback ? (
              <div style={{ display: 'grid', placeItems: 'center', minHeight: '340px' }}>
                <img
                  src="/mascot/orbi-cutout.png"
                  alt="Orbi mascot"
                  style={{
                    maxWidth: '290px',
                    width: '100%',
                    height: 'auto',
                    filter: 'drop-shadow(0 20px 40px rgba(43,184,240,0.35))',
                  }}
                />
              </div>
            ) : (
              <Hero3DVisual />
            )}
          </motion.div>
        </section>

        {/* 1. EXPLORE ORBI */}
        <motion.section id="explore" {...sectionReveal} style={{ padding: '56px 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', color: '#85E6FF' }}>
            01 · EXPLORE ORBI
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', margin: '8px 0 12px' }}>
            A launchpad for curious builders
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '680px', lineHeight: 1.65, marginBottom: '28px' }}>
            ORBI breaks down artificial intelligence into clear, hands-on steps so students can move
            from curiosity to real apps, websites, videos, and visual designs.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {ORBI_WAY_STEPS.map((s) => (
              <div key={s.number} className="glass-card" style={{ padding: '22px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: s.color }}>{s.number}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', margin: '6px 0 8px' }}>
                  {s.title}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 2. LEARN */}
        <motion.section id="learn" {...sectionReveal} style={{ padding: '56px 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', color: '#85E6FF' }}>
            02 · LEARN
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', margin: '8px 0 24px' }}>
            Structured AI learning paths
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
            {LEARNING_PATHS.map((path, idx) => (
              <article
                key={path.id}
                className="glass-card card-interactive"
                style={{
                  padding: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  borderTop: `3px solid ${path.color}`,
                }}
              >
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
                      View in 3D
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* 3. BUILD */}
        <motion.section id="create" {...sectionReveal} style={{ padding: '56px 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', color: '#85E6FF' }}>
            03 · BUILD
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', margin: '8px 0 10px' }}>
            {CREATION_SECTION_COPY.headline}
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '660px', lineHeight: 1.6, marginBottom: '24px' }}>
            {CREATION_SECTION_COPY.description}
          </p>

          {/* 4 Creation Workflows */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
            {CREATION_STATIONS.map((st) => (
              <button
                key={st.id}
                type="button"
                className="btn-ghost"
                onClick={() => openModal({ type: 'station', station: st })}
              >
                {st.label} Workflow →
              </button>
            ))}
          </div>

          {/* 3 Project Showcases */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
            {PROJECTS.map((proj) => (
              <article
                key={proj.id}
                className="glass-card card-interactive"
                style={{
                  padding: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  borderTop: `3px solid ${proj.color}`,
                }}
              >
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
        </motion.section>

        {/* 4. DISCOVER AI */}
        <motion.section id="discover-ai" {...sectionReveal} style={{ padding: '56px 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', color: '#85E6FF' }}>
            04 · DISCOVER AI
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', margin: '8px 0 10px' }}>
            Explore AI capabilities & tools
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>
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
        </motion.section>

        {/* 5. COMMUNITY */}
        <motion.section id="community" {...sectionReveal} style={{ padding: '56px 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="glass-card" style={{ padding: '32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', color: '#E98BC4' }}>
                05 · COMMUNITY & MISSION
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', margin: '8px 0 12px' }}>
                {ABOUT_CONTENT.headline}
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.65, margin: 0 }}>
                {ABOUT_CONTENT.body}
              </p>
            </div>
            <div
              style={{
                padding: '22px',
                borderRadius: '18px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px dashed rgba(133, 230, 255, 0.35)',
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#85E6FF' }}>
                STUDENT COMMUNITY HUB · COMING SOON
              </div>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.55, margin: '8px 0 14px' }}>
                Peer project showcases and collaborative study circles are planned for a future
                release. Have an idea or question? Reach out directly.
              </p>
              <a className="btn-ghost" href={`mailto:${ABOUT_CONTENT.email}`}>
                Email {ABOUT_CONTENT.email} ↗
              </a>
            </div>
          </div>
        </motion.section>

        {/* 6. FINAL CTA */}
        <motion.section
          {...sectionReveal}
          style={{
            padding: '56px 32px',
            marginTop: '24px',
            borderRadius: '28px',
            textAlign: 'center',
            background:
              'linear-gradient(135deg, rgba(43, 184, 240, 0.14), rgba(109, 63, 224, 0.2))',
            border: '1px solid rgba(133, 230, 255, 0.28)',
          }}
        >
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 4vw, 44px)', margin: '0 0 12px' }}>
            READY TO EXPLORE WHAT&apos;S POSSIBLE?
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '560px', margin: '0 auto 26px', lineHeight: 1.6 }}>
            Start with AI Fundamentals, experiment in a guided workflow, or replay the 3D universe
            introduction anytime.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => openModal({ type: 'lesson', path: LEARNING_PATHS[0] })}
            >
              Get Started
            </button>
            <a className="btn-ghost" href={`mailto:${ABOUT_CONTENT.email}`}>
              Contact Orbi ↗
            </a>
            {!isFallback && (
              <button type="button" className="btn-ghost" onClick={() => replayJourney()}>
                Replay 3D Intro
              </button>
            )}
          </div>
        </motion.section>
      </main>

      <footer
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '28px 20px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '13px',
        }}
      >
        <div>
          {ABOUT_CONTENT.footerTagline} · {ABOUT_CONTENT.copyright}
        </div>
      </footer>
    </div>
  );
}
