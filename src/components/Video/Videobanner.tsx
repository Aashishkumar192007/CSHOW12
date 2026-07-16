import React, { useState } from 'react';
import host from '../../host';

export const VideoBanner: React.FC = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="video-expo w-75 mx-auto position-relative mb-minus">
      {!showVideo ? (
        <>
          <img
            src={`${host}/thumb.png`}
            alt="Video thumbnail"
            className="p-2 bg-white"
            style={{ borderRadius: '8px' }}
          />

          <div className="video-button text-center position-absolute top-50 start-50 z-index2 translate-middle">
            <div className="call-button text-center">
              <button
                type="button"
                className="play-btn"
                onClick={() => setShowVideo(true)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  cursor: 'pointer',
                }}
              >
      <i
        className="fa fa-play"
        style={{
          color: 'white',
          fontSize: '25px',
          paddingLeft: '8px',
          padding: '6px',
          borderRadius: '50%',
        }}
      />              </button>
            </div>
          </div>
        </>
      ) : (
        // iFrame Replaces Image When Clicked
        <div
          className="position-relative"
          style={{ paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '8px' }}
        >
          <iframe
            src={`${host}/Vdo/cs.mp4`}
            title="Creativeshowz Event Video"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              borderRadius: '8px',
            }}
          />
        </div>
      )}
    </div>
  );
};
