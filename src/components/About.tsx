import { useState, useEffect, useRef } from "react";
import audienceImage from "@/assets/audience-grayscalee.jpg";

const About = () => {
  const [scale, setScale] = useState(1);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastTime = 0;
    const throttleDelay = 100;

    const handleScroll = () => {
      const now = Date.now();
      if (now - lastTime < throttleDelay) return;
      lastTime = now;

      if (!bgRef.current) return;
      
      const rect = bgRef.current.getBoundingClientRect();
      const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;

      if (isInViewport) {
        const elementMidpoint = rect.top + rect.height / 2;
        const viewportMidpoint = window.innerHeight / 2;
        const distance = Math.abs(elementMidpoint - viewportMidpoint);
        const maxDistance = window.innerHeight / 2 + rect.height / 2;
        const normalizedDistance = Math.min(distance / maxDistance, 1);
        const scrollProgress = 1 - normalizedDistance;
        const newScale = 1 + (scrollProgress * 0.15);
        setScale(newScale);
      } else {
        setScale(1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative overflow-hidden py-8 md:py-12 px-4 md:px-[15px] bg-slate-50">
      <div className="max-w-7xl mx-auto px-2 md:px-4">
        <div 
          className="relative grayscale overflow-hidden rounded-[40px] md:rounded-[100px]"
          style={{
            minHeight: '500px',
          }}
        >
          <div 
            ref={bgRef}
            className="absolute inset-0" 
            style={{
              backgroundImage: `url(${audienceImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transform: `scale(${scale})`,
              transition: 'transform 0.1s ease-out',
              transformOrigin: 'center center'
            }}
          />
          <div className="absolute inset-0 bg-primary/60 mx-0 my-0 px-0 rounded-[40px] md:rounded-[100px]" />
        
          <div className="relative max-w-4xl mx-auto text-center py-8 px-4 md:py-[40px] md:px-[32px]">
            <h2 className="font-sansita font-bold text-white mb-6 md:mb-12 text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
              ABOUT LUIS
            </h2>
            <p className="font-raleway text-white mb-4 md:mb-6 text-base md:text-lg lg:text-xl leading-relaxed">
              With over <strong>9 years</strong> of experience, Luis Shrestha is one of Nepal's finest sleight-of-hand artists, performing close-up magic, stage magic, and mentalism across a wide range of venues. His experience includes television appearances and performances for leading brands such as Fonepay, Siddhartha Bank, Red Bull, Leapfrog and many more.
            </p>
            <p className="font-raleway text-white text-base md:text-lg lg:text-xl leading-relaxed">
             As <strong>President of the Nepali Brotherhood of Magicians</strong>, Luis actively contributes to the growth of Nepal's magic community through initiatives like open mics and public shows. Beyond performing, he is also one of the few magicians in Nepal who creates and develops original magic acts, combining creativity, technical skill, and showmanship to create unforgettable experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
