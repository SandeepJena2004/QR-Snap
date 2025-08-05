import React from 'react';
import Header from './components/Header';
import QRGenerator from './components/QRGenerator';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-lime-950 flex flex-col font-sans border-4 border-lime-400 rounded-xl animate-breathing">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10">
        <div className="max-w-2xl w-full bg-zinc-900/80 shadow-lg shadow-lime-400/20 rounded-2xl p-8 ring-1 ring-lime-400/20 animate-fadeIn">
          <h2 className="text-lime-300 text-2xl font-bold mb-3 tracking-tight flex flex-col items-center gap-2 text-center">
            <span>Instant QR Code Generator</span>
          </h2>
          <p className="text-lime-200 mb-5 text-center">
            Generate QR codes instantly without any server delays or API calls.<br />
            <span className="text-lime-400 font-semibold">Your data never leaves your browser.</span> Everything works offline and securely.<br />
            Download your QR codes as high-quality PNG images with one click.
          </p>
          <QRGenerator />
        </div>
      </main>
      <footer className="text-center text-sm text-lime-500 mt-auto py-4 opacity-80">
        <span>
          • Made with React, Tailwind CSS, Lucide Icons •
        </span>
      </footer>
    </div>
  );
}

export default App;


