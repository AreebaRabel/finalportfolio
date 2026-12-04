import React from 'react';

export default function ContactModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="cm-overlay" onClick={onClose}>
      <style>{`
        .cm-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(30, 43, 60, 0.45);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          padding: 1rem;
          animation: cmFadeIn 0.2s ease-out;
        }

        @keyframes cmFadeIn {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }

        .cm-card {
          position: relative;
          width: 100%;
          max-width: 460px;
          background-color: #FDE98D;
          border: 2px solid #1E2B3C;
          border-radius: 24px;
          padding: 2.5rem 0.75rem 0.75rem 0.75rem;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
          overflow: hidden;
        }

        .cm-close-btn {
          position: absolute;
          top: 0.65rem;
          right: 0.85rem;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1.5px solid #1E2B3C;
          background: transparent;
          color: #1E2B3C;
          font-size: 0.95rem;
          font-weight: bold;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          z-index: 10;
        }

        .cm-close-btn:hover {
          background-color: #1E2B3C;
          color: #FDE98D;
        }

        .cm-iframe {
          width: 100%;
          height: 410px;
          border: 0;
          border-radius: 16px;
          display: block;
        }
      `}</style>

      <div className="cm-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="cm-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        <iframe
          className="cm-iframe"
          src="https://app.w3forms.com/f/h2j6t8hms8"
          title="Contact Form"
          loading="lazy"
        />
      </div>
    </div>
  );
}