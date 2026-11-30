// src/App.jsx
import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import BackToTop from './components/BackToTop.jsx';
import Footer from './sections/Footer.jsx';

import { LanguageSync } from './i18n.js';
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ContestsPage = lazy(() => import('./pages/ContestsPage.jsx'));
const PrestigiousContestsPage = lazy(() => import('./pages/PrestigiousContestsPage.jsx'));
const OrganizerLoginPage = lazy(() => import('./pages/OrganizerLoginPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const NewsPage = lazy(() => import('./pages/NewsPage.jsx'));
const OrganizersPage = lazy(() => import('./pages/OrganizersPage.jsx'));
const ResultsPage = lazy(() => import('./pages/ResultsPage.jsx'));

export default function App() {
  return (
    <Router>
      <LanguageSync />
      <ScrollProgress />
      <Header />

      <main>
        <Suspense fallback={<div className="min-h-[50svh] bg-ink" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contests" element={<ContestsPage />} />
            <Route path="/prestigious-contests" element={<PrestigiousContestsPage />} />
            <Route path="/prestigious-contests/:id" element={<PrestigiousContestsPage />} />
            <Route path="/organizer/login" element={<OrganizerLoginPage />} />
            <Route path="/organizers" element={<OrganizersPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:slug" element={<NewsPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <BackToTop />
    </Router>
  );
}
