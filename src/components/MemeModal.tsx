import { useState } from "react";

export function MemeModal(props: { isOpen: boolean; onClose: () => void; memes: string[] }) {
  const memes = props.memes;
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!props.isOpen) {
    return null;
  }

  function showNext(event: React.MouseEvent) {
    event.stopPropagation();
    setCurrentIndex((currentIndex + 1) % memes.length);
  }

  function showPrevious(event: React.MouseEvent) {
    event.stopPropagation();
    setCurrentIndex((currentIndex - 1 + memes.length) % memes.length);
  }

  function keepOpen(event: React.MouseEvent) {
    event.stopPropagation();
  }

  let counterText = "";
  if (memes.length > 0) {
    counterText = `${currentIndex + 1} / ${memes.length}`;
  }

  return (
    <div className="meme-modal-overlay" onClick={props.onClose}>
      <div className="meme-modal-content" onClick={keepOpen}>
        <button className="meme-modal-close" onClick={props.onClose} aria-label="Close">
          ✕
        </button>
        <h2 className="meme-modal-title">memes I like</h2>

        {memes.length > 0 ? (
          <div className="meme-carousel">
            <button className="meme-nav-btn prev-btn" onClick={showPrevious} aria-label="Previous meme">
              ❮
            </button>
            <div className="meme-image-container">
              <img src={memes[currentIndex]} alt={`Meme ${currentIndex + 1}`} className="meme-image" />
            </div>
            <button className="meme-nav-btn next-btn" onClick={showNext} aria-label="Next meme">
              ❯
            </button>
          </div>
        ) : (
          <p>No memes found.</p>
        )}
        <div className="meme-counter">{counterText}</div>
      </div>
    </div>
  );
}
