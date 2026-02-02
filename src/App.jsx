import React, { useState } from "react";
import "./index.css"; 

// Import Components
import Navbar from "./components/Navbar";

// Import Pages
import About from './pages/About';
import Home from "./pages/Home";
import Progress from "./pages/Progress";
import Tasks from "./pages/Tasks";
import Journal from "./pages/Journal";

function App() {
  const [activeTab, setActiveTab] = useState('Home');

  // Contoh data sementara untuk statistik di Home
  const taskCount = 3; 
  const journalCount = 5;

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-purple-500/30">
      {/* Navigasi Utama */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Konten Utama */}
      <main className="max-w-2xl mx-auto px-6 pt-28 pb-10">
        {activeTab === 'Home' && (
          <Home taskCount={taskCount} journalCount={journalCount} />
        )}
        
        {activeTab === 'About' && <About />}

        {activeTab === 'Progress' && <Progress />}
        
        {activeTab === 'Tasks' && <Tasks />}
        
        {activeTab === 'Journal' && <Journal />}
        
        {/* Halaman yang belum dibuat */}
        {['About', 'Contact'].includes(activeTab) && (
          <div className="fade-in text-center pt-20">
            <h2 className="text-xl font-bold text-purple-400 mb-2">{activeTab} Page</h2>
            <p className="text-gray-500 italic">Coming soon, Mpah!</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;