import React from 'react';
import { QrCode } from 'lucide-react';

const Header = () => (
  <header className="w-full flex items-center justify-center py-8 bg-gradient-to-r from-lime-400/5 via-zinc-900 to-lime-500/10 select-none shadow shadow-lime-400/10">
    <span className="flex items-center gap-3 text-3xl font-extrabold text-lime-400 tracking-tight">
      <QrCode className="w-10 h-10 text-lime-400 drop-shadow" />
      Snap QR <span className="text-zinc-100 font-light tracking-wide"></span>
    </span>
  </header>
);

export default Header;
