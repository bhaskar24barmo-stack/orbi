import { useState, useEffect } from 'react';
import { useOrbiStore } from '../core/store';
import type { LessonItem } from '../data/learningPaths';

export function LessonModal() {
  const activeModal = useOrbiStore((s) => s.activeModal);
  const closeModal = useOrbiStore((s) => s.closeModal);
  const [selectedLesson, setSelectedLesson] = useState<LessonItem | null>(null);

  useEffect(() => {
    setSelectedLesson(null);
  }, [activeModal]);

  if (!activeModal || activeModal.type !== 'lesson') return null;

  const { path } = activeModal;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lesson-modal-title"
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
          width: 'min(680px, 100%)',
          maxHeight: '86vh',
          overflowY: 'auto',
          padding: '28px',
          position: 'relative',
          borderColor: path.color,
        }}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close modal"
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

        <div
          style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: path.accent,
            textTransform: 'uppercase',
            paddingRight: '52px',
          }}
        >
          {selectedLesson
            ? `${path.title.toUpperCase()} · LESSON`
            : `LEARNING PATH · ${path.lessons.length} STARTER LESSONS`}
        </div>

        <h2
          id="lesson-modal-title"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '28px',
            margin: '8px 0 10px',
          }}
        >
          {selectedLesson ? selectedLesson.title : path.title}
        </h2>

        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, margin: '0 0 20px' }}>
          {selectedLesson ? selectedLesson.summary : path.modalDescription}
        </p>

        {selectedLesson ? (
          <div style={{ display: 'grid', gap: '14px' }}>
            <div
              style={{
                padding: '16px',
                borderRadius: '14px',
                background: 'rgba(43, 184, 240, 0.08)',
                border: '1px solid rgba(43, 184, 240, 0.25)',
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#85E6FF' }}>
                TRY THIS ACTIVITY ({selectedLesson.duration})
              </div>
              <p style={{ margin: '6px 0 0', lineHeight: 1.5 }}>{selectedLesson.activity}</p>
            </div>

            <div
              style={{
                padding: '16px',
                borderRadius: '14px',
                background: 'rgba(109, 63, 224, 0.12)',
                border: '1px solid rgba(167, 139, 250, 0.25)',
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#E98BC4' }}>
                KEY TAKEAWAY
              </div>
              <p style={{ margin: '6px 0 0', lineHeight: 1.5 }}>{selectedLesson.takeaway}</p>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setSelectedLesson(null)}
              >
                ← All lessons in {path.title}
              </button>
              <button type="button" className="btn-primary" onClick={closeModal}>
                Back to universe
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '10px' }}>
            {path.lessons.map((lesson, idx) => (
              <div
                key={lesson.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '14px 16px',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--stroke)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '15px' }}>
                    <span style={{ color: path.accent, marginRight: '10px' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {lesson.title}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '3px' }}>
                    {lesson.duration} · {lesson.takeaway}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '8px 14px', flexShrink: 0 }}
                  onClick={() => setSelectedLesson(lesson)}
                >
                  Open
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
