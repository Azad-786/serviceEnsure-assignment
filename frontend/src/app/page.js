// app/page.js

'use client'; // This is a client component because of useEffect and AOS

import { useEffect } from 'react';
import AOS from 'aos';

import "bootstrap-icons/font/bootstrap-icons.css";
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Features from './components/Feature';
import Plan from './components/Plan';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function HomePage() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <Services />
      <Features />
      <Plan />
      <Contact />
      <Footer />
    </>
  );
}
