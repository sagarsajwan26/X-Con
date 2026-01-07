"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import IconBoxHero from "./cards/iconBoxHero";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const text = "The Global Stage for Cybersecurity Excellence";

export const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set([headlineRef.current, subtextRef.current, ctaRef.current], {
        y: 60,
        opacity: 0,
        skewY: 3
      });

      // Hero entrance animations
      const tl = gsap.timeline({ delay: 0.3 });
      
      tl.to(headlineRef.current, {
        y: 0,
        opacity: 1,
        skewY: 0,
        duration: 1.2,
        ease: "power3.out"
      })
      .to(subtextRef.current, {
        y: 0,
        opacity: 1,
        skewY: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.8")
      .to(ctaRef.current, {
        y: 0,
        opacity: 1,
        skewY: 0,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.6");

      // CTA floating animation
      gsap.to(ctaRef.current, {
        y: -8,
        duration: 2.5,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1
      });

      // Mouse move image tracking
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        
        const xPercent = (clientX / innerWidth - 0.5) * 30;
        const yPercent = (clientY / innerHeight - 0.5) * 30;
        
        gsap.to(imageRef.current, {
          x: xPercent,
          y: yPercent,
          duration: 0.8,
          ease: "power2.out"
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen" ref={heroRef}>
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-gray-900 to-black">
        {/* Animated grid */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          animation: 'gridFloat 25s linear infinite'
        }} />
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-60"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`,
                animation: `float ${4 + i}s ease-in-out infinite ${i * 0.5}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Animated Shape - Right Side */}
      <div className="absolute z-10 right-0 top-1/2 -translate-y-1/2 opacity-60">
        <Image
          src="/assets/shape-nineteen.png"
          alt="Shape Nineteen"
          width={200}
          height={200}
          className="filter brightness-75"
          style={{
            animation: 'bounce 3s ease-in-out infinite'
          }}
        />
      </div>
      
      {/* Animated Shape - Left Side */}
      <div className="absolute z-10 left-0 top-1/3 opacity-60">
        <Image
          src="/assets/shape-twentysix.png"
          alt="Shape Twenty Six"
          width={250}
          height={250}
          className="filter brightness-75"
          style={{
            animation: 'bounce 4s ease-in-out infinite reverse'
          }}
        />
      </div>
      
      {/* Floating IconBox - Left Top Outside */}
      <div className="absolute z-30 top-16 -left-8 lg:top-24 lg:-left-12">
        <IconBoxHero className="bg-white/10 backdrop-blur-md border border-cyan-500/20" />
      </div>
      
      {/* Floating IconBox - Right Below Half Outside */}
      <div className="absolute z-30 bottom-4 right-4 lg:bottom-8 lg:right-8">
        <IconBoxHero className="bg-white/10 backdrop-blur-md border border-cyan-500/20" />
      </div>
      
      <div className="relative z-20 min-h-screen p-8">
        <div className="relative z-20 grid lg:grid-cols-2 gap-12 items-center h-full min-h-screen max-w-7xl mx-auto">
          {/* Left Side - Text Content */}
          <div className="space-y-8">
            <Banner />
            
            <h1 
              ref={headlineRef}
              className="text-4xl lg:text-7xl font-bold font-heading text-white leading-tight tracking-tight"
            >
              <span className="bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent">
                {text}
              </span>
            </h1>
            
            <p
              ref={subtextRef}
              className="text-xl font-medium leading-relaxed text-slate-300 font-body max-w-lg opacity-90"
            >
              Xcon India brings together world-class experts, security leaders, and
              professionals for high-impact conferences and elite technical
              training.
            </p>
            
            <Link href="/sign-up">
              <button
                ref={ctaRef}
                className="group relative flex items-center justify-center w-64 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-lg font-semibold text-white font-body shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 border border-cyan-400/30"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/20 to-blue-500/20 blur-xl group-hover:blur-2xl transition-all duration-300" />
                <span className="relative z-10">Explore Events</span>
                <ArrowRight className="h-5 w-5 ml-3 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </Link>
          </div>

          {/* Right Side - Moving Image */}
          <div className="relative flex items-center justify-center">
            <div 
              ref={imageRef}
              className="w-full max-w-lg h-[500px] rounded-2xl overflow-hidden shadow-2xl"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gridFloat {
          0% { transform: translate(0, 0); }
          100% { transform: translate(80px, 80px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-15px) scale(1.05); }
        }
      `}</style>
    </div>
  );
};

const Banner = () => {
  return (
    <Link href="/blog/Artificial-Intelligence">
      <div className="w-fit px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 flex items-center gap-3 shadow-xl hover:bg-white/10 transition-all duration-300">
        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
        <Image
          height={20}
          width={20}
          src="/assets/banner_Icon.svg"
          alt="hero_text"
          className="size-5 filter brightness-0 invert"
        />
        <p className="text-sm font-semibold font-body text-cyan-100">
          Upcoming: Executive Cybersecurity Briefing 2024
        </p>
      </div>
    </Link>
  );
};
