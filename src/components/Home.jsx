import { useState, useEffect } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const MATH_CHARS = '0123456789∑∫π∞√≠≈≤≥+-=*/%Δ∇Ωθλμ';

const DecryptText = ({ text }) => {
  const reduceMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(() =>
    text.split('').map(c => c === ' ' ? ' ' : MATH_CHARS[Math.floor(Math.random() * MATH_CHARS.length)]).join('')
  );

  useEffect(() => {
    if (reduceMotion) return;
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(() => {
        return text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return text[index];
            }
            return MATH_CHARS[Math.floor(Math.random() * MATH_CHARS.length)];
          })
          .join('');
      });

      if (iteration >= text.length) {
        clearInterval(interval);
      }

      iteration += 1 / 2;
    }, 40);

    return () => clearInterval(interval);
  }, [text, reduceMotion]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{reduceMotion ? text : displayText}</span>
    </>
  );
};

const Home = () => {
  return (
    <section id="Home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[var(--color-darker-bg)] scroll-mt-[72px]">


      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-32 md:pt-48">
        <div className="relative z-30 grid grid-cols-1 md:grid-cols-2 gap-8 items-end mb-16 md:mb-24">
          <m.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-[var(--color-card-bg)] border border-[var(--color-border-color)] rounded-full py-1.5 px-3 text-xs font-medium text-[var(--color-text-light)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse"></span>
              Available for Work
            </div>
            <h1 className="text-2xl uppercase md:text-3xl lg:text-4xl font-medium leading-tight text-accent font-mono tracking-tight">
              <span className="sr-only">Hasibe Nida Akdoğan, </span>
              <DecryptText text="Data-Driven" /> <br /> <DecryptText text="Software Developer" />
            </h1>
          </m.div>

          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col md:items-end space-y-6 text-left md:text-right"
          >
            <p className="text-[var(--color-text-light)] text-sm md:text-base max-w-sm">
              Software Developer building data-driven applications with Python and SQL, from a machine-learning-assisted decision engine to full-stack web apps, grounded in a Mathematics degree.
            </p>
            <div className="flex flex-wrap items-center gap-3 md:flex-row-reverse md:justify-start">
              <a href="#Projects" className="inline-flex items-center gap-3 bg-[var(--color-accent)] hover:bg-[var(--color-accent-light)] transition-colors text-black rounded-full py-2.5 pl-2.5 pr-6 font-medium text-sm w-fit shadow-[0_0_20px_rgba(223,255,0,0.3)]">
                <span className="bg-black text-[var(--color-accent)] rounded-full p-1">
                  <ArrowRight className="w-4 h-4" />
                </span>
                See my works
              </a>
              <a href="/cv/Hasibe_Nida_Akdogan_CV_EN.pdf" download className="inline-flex items-center gap-3 border border-[var(--color-border-color)] hover:border-[var(--color-accent)] text-white hover:text-[var(--color-accent)] transition-colors rounded-full py-2.5 pl-2.5 pr-6 font-medium text-sm w-fit">
                <span className="border border-current rounded-full p-1">
                  <Download className="w-4 h-4" />
                </span>
                Download CV
              </a>
            </div>
          </m.div>
        </div>

        {/* Huge Name & Sandwiched Image */}
        <div className="relative w-full mt-8 md:mt-12">

          {/* Background Image (Middle layer) */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[100vw] max-w-[1200px] h-[min(78vh,760px)] pointer-events-none z-10 flex justify-center items-end">
            <img
              src="/img/hero.webp"
              alt="Hasibe Nida Akdoğan"
              width="1011"
              height="1403"
              fetchPriority="high"
              className="w-full h-full scale-110 origin-bottom object-contain object-bottom opacity-80"
            />
          </div>

          {/* Name (In Front of Image) */}
          <p aria-hidden="true" className="relative z-20 w-full text-center whitespace-nowrap text-[min(14vw,190px)] font-bold tracking-tight leading-none select-none drop-shadow-2xl text-white font-[Inter,sans-serif]">
            Hasibe Nida
          </p>

          {/* Fade Gradient (Top-most layer) */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[100vw] h-40 bg-gradient-to-t from-[var(--color-darker-bg)] to-transparent z-30 pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default Home;
