import { Component, lazy, Suspense, useState, useEffect } from 'react';

const Hero3D = lazy(() => import('./Hero3D'));

function Diagram() {
  return (
    <svg viewBox="-250 -250 500 500" width="100%" height="100%" aria-hidden="true">
      <g stroke="#aab3ad" fill="none">
        <path d="M-190 -90L0 0L-110 120M60 -165L0 0L180 55" />
        <circle r="88" />
        <circle r="104" />
      </g>
      <circle r="64" fill="#f7c948" />
      <circle cx="-190" cy="-90" r="24" fill="#ff7a59" />
      <circle cx="-110" cy="120" r="24" fill="#66e3ff" />
      <circle cx="60" cy="-165" r="24" fill="#ff7a59" />
      <circle cx="180" cy="55" r="24" fill="#66e3ff" />
    </svg>
  );
}

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Diagram /> : this.props.children;
  }
}

export default function Sculpture() {
  const [interactive, setInteractive] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () =>
      setInteractive(
        !preference.matches && !!document.createElement('canvas').getContext('webgl2'),
      );
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  return (
    <div
      className="hero-canvas"
      role="img"
      aria-label="Four connected services around a central gold node"
    >
      <SceneBoundary>
        <Suspense fallback={<Diagram />}>{interactive ? <Hero3D /> : <Diagram />}</Suspense>
      </SceneBoundary>
    </div>
  );
}
