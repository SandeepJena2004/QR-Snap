import React, { useState, useRef } from 'react';
import { Download, QrCode } from 'lucide-react';
import QRCode from 'qrcode';

const QRGenerator = () => {
  const [state, setState] = useState({
    inputText: '',
    qrCodeUrl: '',
    isGenerating: false,
    error: ''
  });
  const canvasRef = useRef(null);

  const generateQRCode = async () => {
    if (!state.inputText.trim()) {
      setState(prev => ({ ...prev, error: 'Please enter some text or URL' }));
      return;
    }
    setState(prev => ({ ...prev, isGenerating: true, error: '' }));
    try {
      const canvas = canvasRef.current;
      if (!canvas) throw new Error('Canvas not available');
      await QRCode.toCanvas(canvas, state.inputText, {
        width: 300,
        margin: 2,
        color: {
          dark: '#A3E635', // lime-400
          light: '#0a0a0a' // near-black bg
        }
      });
      const dataUrl = canvas.toDataURL('image/png');
      setState(prev => ({ ...prev, qrCodeUrl: dataUrl, isGenerating: false }));
    } catch {
      setState(prev => ({
        ...prev,
        error: 'Failed to generate QR code. Please try again.',
        isGenerating: false
      }));
    }
  };

  const downloadQRCode = () => {
    if (!state.qrCodeUrl) return;
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = state.qrCodeUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleInputChange = event => {
    setState(prev => ({ ...prev, inputText: event.target.value, error: '' }));
  };

  const handleKeyPress = event => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      generateQRCode();
    }
  };

  return (
    <section className="flex flex-col items-center gap-6">
      {/* Input */}
      <div className="relative w-full max-w-lg">
        <label className="text-lime-300 font-semibold mb-2 block">
          Enter text or URL to encode:
        </label>
        <textarea
          rows={3}
          value={state.inputText}
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
          placeholder="Type or paste text here..."
          className="w-full p-4 pr-12 rounded-lg border-2 border-lime-400/30 bg-transparent text-lime-100 placeholder:text-lime-400 
            focus:outline-none focus:border-lime-400 shadow ring-1 ring-lime-400/10 font-mono resize-none transition"
        />
        <QrCode className="absolute right-0 top-0 w-6 h-6 text-lime-400 opacity-70 pointer-events-none" />
      </div>

      {/* Error message */}
      {state.error && (
        <div className="w-full max-w-lg bg-lime-700/40 border border-lime-400 text-lime-100 rounded-lg px-4 py-3 mb-2 font-bold shadow animate-fadeIn">
          {state.error}
        </div>
      )}

      {/* QR Code Display */}
      <div className="min-h-[340px] flex flex-col items-center gap-2">
        <canvas
          ref={canvasRef}
          className={state.qrCodeUrl ? "mt-2 shadow-lg shadow-lime-400/30 bg-black rounded-xl p-2" : "hidden"}
          style={{ width: 300, height: 300, background: 'black' }}
          aria-label="Generated QR code"
        />
      </div>

      {/* Buttons section – UNCHANGED, use your existing button code here */}

      <div className="flex items-center gap-3 mt-4">
       
     {/* //////////////////////////////////////////////////////////////////////////////////////// */}

        <button
  className={`
    relative px-8 py-4 max-w-md mb-6
    text-white font-semibold text-lg rounded-2xl
    flex items-center justify-center gap-2
    transition-all duration-300 ease-out
    bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-pink-500/30 
    hover:from-pink-500/40 hover:via-purple-500/40 hover:to-indigo-500/40 
    hover:scale-105 shadow-lg shadow-indigo-500/25 
    hover:shadow-xl hover:shadow-purple-500/30
    backdrop-blur-md backdrop-filter border border-white/20
    focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75
    active:scale-95 group
    ${state.isGenerating || !state.inputText.trim() ? 'opacity-60 cursor-not-allowed' : ''}
  `}
  
  onClick={generateQRCode}
  disabled={state.isGenerating || !state.inputText.trim()}
>
    
  {state.isGenerating ? 'Generating…' : 'Generate QR Code'}
  {/* <QrCode className="absolute left-1 mid-0 w-6 h-6 text-white-400 opacity-70 pointer-events-none" /> */}
</button>


        <button
    onClick={downloadQRCode}
    className="
      relative px-8 py-4 max-w-md mb-6
    text-white font-semibold text-lg rounded-2xl
    flex items-center justify-center gap-2
    transition-all duration-300 ease-out
    bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-pink-500/30 
    hover:from-pink-500/40 hover:via-purple-500/40 hover:to-indigo-500/40 
    hover:scale-105 shadow-lg shadow-indigo-500/25 
    hover:shadow-xl hover:shadow-purple-500/30
    backdrop-blur-md backdrop-filter border border-white/20
    focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75
    active:scale-95 group
    "
    aria-label="Download QR Code"
  >
    <span className="relative z-10 flex items-center justify-center gap-2">
      <svg 
        className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
        />
      </svg>
      Download QR Code
    </span>
    
    {/* Animated background gradient overlay */}
    <div className="
      absolute inset-0 
      bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20
      rounded-2xl 
      opacity-0 
      group-hover:opacity-100 
      transition-opacity duration-300
    "></div>
    
    {/* Glass reflection effect */}
    <div className="
      absolute inset-0 
      bg-gradient-to-b from-white/10 to-transparent 
      rounded-2xl 
      pointer-events-none
    "></div>
  </button>
  
  {/* ///////////////////////////////////////////////////////////////////////////////////////// */}
      </div>
    </section>
  );
};

export default QRGenerator;
