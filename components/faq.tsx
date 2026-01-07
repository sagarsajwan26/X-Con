"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import IconBoxHero from "./cards/iconBoxHero";
import { FAQData } from "@/lib/data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FAQSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    
    if (!video || !section) return;

    gsap.set(video, { scale: 0.8, opacity: 0.3 });

    ScrollTrigger.create({
      trigger: section,
      start: "top 80%",
      end: "bottom 20%",
      onEnter: () => {
        gsap.to(video, {
          scale: 1,
          opacity: 0.6,
          duration: 1.5,
          ease: "power2.out"
        });
        video.play();
      },
      onLeave: () => {
        gsap.to(video, {
          scale: 0.8,
          opacity: 0.3,
          duration: 1,
          ease: "power2.in"
        });
      },
      onEnterBack: () => {
        gsap.to(video, {
          scale: 1,
          opacity: 0.6,
          duration: 1.5,
          ease: "power2.out"
        });
        video.play();
      },
      onLeaveBack: () => {
        gsap.to(video, {
          scale: 0.8,
          opacity: 0.3,
          duration: 1,
          ease: "power2.in"
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="w-full h-screen flex items-center justify-center relative" ref={sectionRef}>
      {/* Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-contain z-0 pointer-events-none"
        src="/assets/moon.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      
      {/* Content Overlay */}
      <div className="w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-slate-300 opacity-90">
            Everything you need to know about XCon India
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {FAQData.map((item, index) => (
            <div key={index} className="group">
              <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 hover:bg-white/10 transition-all duration-300 h-full">
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-300 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
