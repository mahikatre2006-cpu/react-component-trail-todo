import { useEffect, useRef } from 'react';
import Hls from 'hls.js';

const HLS_SRC =
  'https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8';

export default function VideoBackground() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls({ enableWorker: false });
      hls.loadSource(HLS_SRC);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
      return () => hls.destroy();
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = HLS_SRC;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(() => {});
      });
    }
  }, []);

  return (
    <div className="video-bg-wrapper">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />

      {/* Overlays */}
      <div className="video-overlay-gradient" />

      {/* Vertical Grid Lines (desktop only) */}
      <div className="grid-lines">
        <div className="grid-line" style={{ left: '25%' }} />
        <div className="grid-line" style={{ left: '50%' }} />
        <div className="grid-line" style={{ left: '75%' }} />
      </div>

      {/* Central Glow Ellipse */}
      <svg
        className="center-glow"
        viewBox="0 0 700 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id="glow-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="25" />
          </filter>
        </defs>
        <ellipse
          cx="350"
          cy="100"
          rx="300"
          ry="70"
          fill="url(#glow-gradient)"
          filter="url(#glow-blur)"
          opacity="0.45"
        />
        <defs>
          <linearGradient id="glow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00b09b" />
            <stop offset="100%" stopColor="#5ed29c" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
