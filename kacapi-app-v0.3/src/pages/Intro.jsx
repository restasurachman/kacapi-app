import { useMemo } from 'react';
import LearningSlideViewer from '../components/slides/LearningSlideViewer.jsx';
import { getIntroSlides } from '../content/introSlides.js';

export default function Intro() {
  const slides = useMemo(getIntroSlides, []);
  return (
    <div className="wrap" style={{ maxWidth: 1180 }}>
      <h1 className="sr">Pengenalan Kacapi</h1>
      <LearningSlideViewer slides={slides} label="Presentasi Pengenalan Kacapi" />
    </div>
  );
}
