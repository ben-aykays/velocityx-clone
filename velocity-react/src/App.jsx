import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ScrollAnimations from './components/ScrollAnimations';
import Home from './pages/Home';
import About from './pages/About';
import Program from './pages/Program';
import TimeTable from './pages/TimeTable';
import Trainers from './pages/Trainers';
import Xbar from './pages/Xbar';
import Contact from './pages/Contact';
import HomePT from './pages/HomePT';

function App() {
  return (
    <div className="app-container">
      <ScrollToTop />
      <ScrollAnimations />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/program" element={<Program />} />
        <Route path="/timetable" element={<TimeTable />} />
        <Route path="/trainers" element={<Trainers />} />
        <Route path="/xbar" element={<Xbar />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/home-pt" element={<HomePT />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
