"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BookACall from "../BookACall";
import { Logo } from "../logo";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Contact = (): JSX.Element => {
  const [email, setEmail] = useState("");
  const newsletterRef = useRef<HTMLDivElement>(null);
  const xTextRef = useRef<HTMLDivElement>(null);
  const conTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const newsletter = newsletterRef.current;
    const xText = xTextRef.current;
    const conText = conTextRef.current;
    
    if (!newsletter || !xText || !conText) return;

    // Set initial positions
    gsap.set(xText, { x: -200, opacity: 0 });
    gsap.set(conText, { x: 200, opacity: 0 });

    ScrollTrigger.create({
      trigger: newsletter,
      start: "top 70%",
      toggleActions: "play none none reverse",
      animation: gsap.timeline()
        .to(xText, { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" })
        .to(conText, { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, "+=0.5")
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="w-full">
      {/* Contact Us Section */}
      <div className="w-full">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-center mb-8 bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Contact Us
        </motion.h2>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-12 mb-8">
          {/* Left Side - Our Details */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-4xl font-semibold text-white mb-3">Join the Global Vanguard</h3>
            <p className="text-xl text-slate-300 mb-4">
              Connect with thousands of elite security professionals worldwide and lead the conversation in cybersecurity.
            </p>
            
            {/* Member Avatars */}
            <div className="flex -space-x-2 mb-4">
              {[
                "avatar1.png",
                "avatar2.png",
                "avatar3.png",
                "avatar4.png",
                "avatar5.png",
                "avatar6.png",
              ].map((item, i) => (
                <div key={item} className="relative group">
                  <div className="w-12 h-12 rounded-full border-2 border-cyan-500/30 group-hover:border-cyan-400/60 transition-all duration-300 overflow-hidden bg-gradient-to-br from-cyan-500/20 to-blue-600/20">
                    <img
                      src={`/assets/avatar/${item}`}
                      alt="Security Leader"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-cyan-500 rounded-full flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg text-white font-medium mb-1">Email</h4>
                  <p className="text-lg text-slate-300">contact@xconindia.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-cyan-500 rounded-full flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg text-white font-medium mb-1">Phone</h4>
                  <p className="text-lg text-slate-300">+91 98765 43210</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-cyan-500 rounded-full flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg text-white font-medium mb-1">Address</h4>
                  <p className="text-lg text-slate-300">Mumbai, Maharashtra, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            className="bg-white/5 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-3xl font-semibold text-white mb-3">Send us a Message</h3>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-cyan-500/20 text-white placeholder-slate-400 focus:border-cyan-400/50 focus:outline-none transition-all duration-300"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-cyan-500/20 text-white placeholder-slate-400 focus:border-cyan-400/50 focus:outline-none transition-all duration-300"
                />
              </div>
              
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-cyan-500/20 text-white placeholder-slate-400 focus:border-cyan-400/50 focus:outline-none transition-all duration-300"
              />
              
              <textarea
                placeholder="Your Message"
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-cyan-500/20 text-white placeholder-slate-400 focus:border-cyan-400/50 focus:outline-none transition-all duration-300 resize-none"
              />
              
              <motion.button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Newsletter Subscription */}
        <motion.div
          ref={newsletterRef}
          className="relative text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* XCON Text - Left Side */}
          <div 
            ref={xTextRef}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-9xl font-bold text-cyan-500 pointer-events-none z-10"
          >
            XCON
          </div>
          
          {/* Image - Right Side */}
          <div 
            ref={conTextRef}
            className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none z-10"
          >
            <img 
              src="/assets/countdown1-1.png" 
              alt="Countdown" 
              className="w-[20vw] h-auto object-contain"
            />
          </div>
          
          <h3 className="text-3xl font-semibold text-white mb-2">Subscribe to Newsletter</h3>
          <p className="text-lg text-slate-300 mb-4 max-w-md mx-auto">
            Stay updated with the latest cybersecurity insights and event announcements.
          </p>
          
          <div className="flex justify-center">
            <BookACall />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
