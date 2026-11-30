import React from 'react';

import Hero from '../sections/Hero.jsx';
import About from '../sections/About.jsx';
import Directions from '../sections/Directions.jsx';
import CultureBeyondBorders from '../sections/CultureBeyondBorders.jsx';

import News from '../sections/News.jsx';
import FilmBanner from '../sections/FilmBanner.jsx';
import CulturalExperiences from '../sections/CulturalExperiences.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Directions />
      <CultureBeyondBorders />
      <News />
      <FilmBanner />
      <CulturalExperiences />
    </>
  );
}
