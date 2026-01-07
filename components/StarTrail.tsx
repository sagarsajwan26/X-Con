"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export const StarTrail = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setTimeout(() => {
        const starCount = Math.floor(Math.random() * 2) + 1;
        
        for (let i = 0; i < starCount; i++) {
          const star = document.createElement('div');
          star.className = 'fixed w-1 h-1 rounded-full pointer-events-none z-50';
          star.style.backgroundColor = '#FFFFFF';
          star.style.boxShadow = '0 0 6px #FFFFFF, 0 0 12px #FFFFFF';
          
          const offsetX = (Math.random() - 0.5) * 40;
          const offsetY = (Math.random() - 0.5) * 40;
          
          star.style.left = (e.clientX + offsetX) + 'px';
          star.style.top = (e.clientY + offsetY) + 'px';
          
          document.body.appendChild(star);
          
          gsap.fromTo(star, 
            { opacity: 0, scale: 0 },
            { 
              opacity: 1, 
              scale: 1, 
              duration: 0.6,
              delay: i * 0.08,
              ease: "power2.out",
              onComplete: () => {
                gsap.to(star, {
                  opacity: 0,
                  scale: 0,
                  duration: 0.8,
                  delay: 1.2,
                  ease: "power2.inOut",
                  onComplete: () => star.remove()
                });
              }
            }
          );
        }
      }, 100);
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none" />;
};