"use client";

import Image from "next/image";

export const BackgroundStars = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {[...Array(80)].map((_, i) => (
        <Image
          key={`bg-star-${i}`}
          src="/assets/bg-star.png"
          alt="Background Star"
          width={16}
          height={16}
          className="absolute opacity-70"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 2}s`
          }}
        />
      ))}
      
      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
};