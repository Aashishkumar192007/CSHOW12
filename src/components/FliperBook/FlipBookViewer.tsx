import React, { useEffect, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';

type Props = {
  pages: string[];
  onClose: () => void;
};

export const FlipBookViewer: React.FC<Props> = ({ pages, onClose }) => {
  const flipBookRef = useRef<any>(null);

  useEffect(() => {
    document.body.classList.add('flipbook-open');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') flipBookRef.current?.flipNext();
      if (e.key === 'ArrowLeft') flipBookRef.current?.flipPrev();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('flipbook-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="flipbook-overlay">
      <button className="close-btn" onClick={onClose}>×</button>
      <div className="flipbook-wrapper">
        <HTMLFlipBook
          ref={flipBookRef}
          width={370}
          height={520}
          size="stretch"
          minWidth={300}
          maxWidth={700}
          minHeight={400}
          maxHeight={900}
          showCover={true}
          mobileScrollSupport={true}
          flippingTime={800}
          drawShadow={true}
          autoSize={true}
          maxShadowOpacity={0.5}
          /** ✅ add missing required props: */
          style={{}}                   // default empty style
          startPage={0}                 // start from first page
          usePortrait={true}            // allow portrait if needed
          startZIndex={0}               // default
          clickEventForward={true}
          useMouseEvents={true}
          swipeDistance={30}            // adjust swipe sensitivity
          showPageCorners={true}
          className="flipbook"
          disableFlipByClick={false}
        >
          {pages.map((page, idx) => (
            <div key={idx} className="page">
              <img src={page} alt={`Page ${idx + 1}`} />
            </div>
          ))}
        </HTMLFlipBook>
      </div>
    </div>
  );
};
