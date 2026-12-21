import { useOrbiStore } from '../core/store';
import { getLearningPathById } from '../data/learningPaths';
import { TOOLS_DISCLAIMER } from '../data/tools';

export function DetailPanel() {
  const activeModal = useOrbiStore((s) => s.activeModal);
  const closeModal = useOrbiStore((s) => s.closeModal);
  const openModal = useOrbiStore((s) => s.openModal);

  if (!activeModal || activeModal.type === 'lesson') return null;

  const openLinkedPath = (pathId: string) => {
    const path = getLearningPathById(pathId);
    if (path) openModal({ type: 'lesson', path });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-panel-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(9, 8, 23, 0.78)',
        backdropFilter: 'blur(12px)',
        display: 'grid',
        placeItems: 'center',
        padding: '20px',
      }}
    >
      <div
        className="glass-card"
        style={{
          width: 'min(580px, 100%)',
          maxHeight: '85vh',
          overflowY: 'auto',
          padding: '28px',
          position: 'relative',
        }}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close panel"
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            minWidth: '44px',
            minHeight: '44px',
            borderRadius: '12px',
            border: '1px solid var(--stroke)',
            background: 'rgba(255,255,255,0.08)',
            color: '#fff',
            fontSize: '20px',
          }}
        >
          ×
        </button>

        {activeModal.type === 'station' && (
          <>
            <div style={{ fontSize: '11px', fontWeight: 700, color: activeModal.station.color }}>
              CREATION LAB · {activeModal.station.label}
            </div>
            <h2 id="detail-panel-title" style={{ fontFamily: 'var(--font-display)', fontSize: '26px', margin: '8px 0' }}>
              {activeModal.station.title}
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{activeModal.station.summary}</p>
            <ol style={{ paddingLeft: '20px', display: 'grid', gap: '10px', margin: '18px 0' }}>
              {activeModal.station.steps.map((step, i) => (
                <li key={i} style={{ lineHeight: 1.5 }}>{step}</li>
              ))}
            </ol>
            <button
              type="button"
              className="btn-primary"
              onClick={() => openLinkedPath(activeModal.station.pathId)}
            >
              Open learning path →
            </button>
          </>
        )}

        {activeModal.type === 'project' && (
          <>
            <div style={{ fontSize: '11px', fontWeight: 700, color: activeModal.project.color }}>
              PROJECT SHOWCASE
            </div>
            <h2 id="detail-panel-title" style={{ fontFamily: 'var(--font-display)', fontSize: '26px', margin: '8px 0' }}>
              {activeModal.project.title}
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{activeModal.project.description}</p>
            <div style={{ margin: '16px 0', padding: '14px', borderRadius: '14px', background: 'rgba(255,255,255,0.04)' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#85E6FF' }}>OUTCOME</div>
              <p style={{ margin: '6px 0 0', lineHeight: 1.5 }}>{activeModal.project.outcome}</p>
            </div>
            <ul style={{ paddingLeft: '20px', display: 'grid', gap: '8px', margin: '14px 0' }}>
              {activeModal.project.stepsOverview.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
              {activeModal.project.toolsUsed.map((t) => (
                <span key={t} className="glass-pill" style={{ padding: '5px 12px', fontSize: '12px' }}>
                  {t}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => openLinkedPath(activeModal.project.linkedPathId)}
            >
              Learn how to build ({activeModal.project.linkedPathLabel}) →
            </button>
          </>
        )}

        {activeModal.type === 'tool' && (
          <>
            <div style={{ fontSize: '11px', fontWeight: 700, color: activeModal.tool.color }}>
              AI TOOL CATEGORY
            </div>
            <h2 id="detail-panel-title" style={{ fontFamily: 'var(--font-display)', fontSize: '26px', margin: '8px 0' }}>
              {activeModal.tool.name}
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{activeModal.tool.description}</p>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#85E6FF', marginTop: '16px' }}>
              STUDENT USE CASES
            </div>
            <ul style={{ paddingLeft: '20px', display: 'grid', gap: '8px', margin: '10px 0 18px' }}>
              {activeModal.tool.useCases.map((u, i) => (
                <li key={i}>{u}</li>
              ))}
            </ul>
            <div
              style={{
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                fontSize: '13px',
                color: '#FCD34D',
              }}
            >
              {TOOLS_DISCLAIMER}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
