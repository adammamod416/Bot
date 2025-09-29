import React from 'react';
import BotGallery from './components/ChatInterface'; // The file is ChatInterface.tsx but it exports BotGallery
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white font-sans">
      <Header />
      <main className="flex-1 w-full">
        <BotGallery />
      </main>
      <Footer />
    </div>
  );
};

export default App;