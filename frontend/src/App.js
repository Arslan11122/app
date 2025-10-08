import React from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";

function App() {
  return (
    <div className="App bg-slate-900 text-white">
      <Header />
      <Hero />
      <About />
      
      {/* Temporary sections for navigation */}
      <section id="portfolio" className="min-h-screen flex items-center justify-center bg-slate-800">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Portfelio Bölümi
          </h2>
          <p className="text-slate-300 text-lg">Portfolionyň içerigi indiki ädimde goşular</p>
        </div>
      </section>
      
      <section id="services" className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Hyzmatlar Bölümi  
          </h2>
          <p className="text-slate-300 text-lg">Hyzmatlar içerigi indiki ädimde goşular</p>
        </div>
      </section>
      
      <section id="contact" className="min-h-screen flex items-center justify-center bg-slate-800">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Habarlaşmak Bölümi
          </h2>
          <p className="text-slate-300 text-lg">Habarlaşmak formy indiki ädimde goşular</p>
        </div>
      </section>
    </div>
  );
}

export default App;