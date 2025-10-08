import React from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Technologies from "./components/Technologies";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App bg-slate-900 text-white">
      <Header />
      <Hero />
      <About />
      <Technologies />
      <Services />
      <Contact />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;