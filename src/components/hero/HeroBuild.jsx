import React, { useState } from 'react';
import { TypeAnimation } from 'react-type-animation';

export default function HeroBuild() {
  const [hideCursor, setHideCursor] = useState(false);

  return (
    <main className="flex-1 flex flex-col items-center justify-center text-center px-4 mt-20">
      {hideCursor && <style>{`.hide-type-cursor::after { display: none !important; }`}</style>}

      <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-8 font-sans">
        Full-Stack Developer & QA Engineer
      </p>
      
      <h1 className="text-7xl md:text-8xl font-serif text-black mb-4 min-h-[72px] md:min-h-[96px]">
        <TypeAnimation
          sequence={[
            "Hi, I'm Lucas", 800,
            () => setHideCursor(true),
          ]}
          wrapper="span"
          cursor={true}
          className="hide-type-cursor"
          repeat={0}
        />
      </h1>
      
      <h2 className="text-4xl md:text-5xl font-serif text-gray-500 mb-8 min-h-[80px] md:min-h-[60px] flex items-center justify-center">
        <TypeAnimation
          sequence={[
            1500, 'I engineer digital experiences.',
            2000, 'Software Engineer focused on scalability.',
            2000, 'Seeking challenges in the financial sector.',
            2000, 'Building with React, Node.js & AWS.', 2000
          ]}
          wrapper="span" cursor={true} repeat={Infinity}
        />
      </h2>

      <p className="max-w-lg text-gray-500 text-lg leading-relaxed mb-24 font-sans">
        Building elegant, scalable systems with 4 years of bridging development and quality assurance.
      </p>
      
      <div className="flex flex-col items-center gap-4 animate-bounce">
        <span className="text-xs text-gray-400 uppercase tracking-widest font-sans">Explore</span>
        <div className="h-10 w-px bg-gray-300"></div>
      </div>
    </main>
  );
}