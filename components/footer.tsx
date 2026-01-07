"use client";

import React from "react";
import { motion } from "motion/react";
import SocialMediaCard from "./cards/SocialMediaCard";
import PaperPinCard from "./cards/paperPin";
import Link from "next/link";
import { Facebook, Github, Instagram, Linkedin, Twitter } from "./icons";
import { Logo } from "./logo";

const footerData = {
  Pages: [
    { name: "Events", path: "/" },
    { name: "Training", path: "/" },
    { name: "Speakers", path: "/" },
    { name: "Pricing", path: "/" },
    { name: "Blog", path: "/" },
  ],
  Legal: [
    { name: "Privacy Policy", path: "/" },
    { name: "Terms of Service", path: "/" },
    { name: "Cookie Policy", path: "/" },
  ],
};

const Footer = () => {
  return (
    <footer className="relative mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Background Pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(59, 130, 246, 0.1) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        
        {/* Floating Cards */}
        <motion.div 
          className="absolute -bottom-16 -left-32 hidden lg:block z-10"
          initial={{ opacity: 0, rotate: -20 }}
          whileInView={{ opacity: 1, rotate: 20 }}
          transition={{ duration: 0.8 }}
        >
          <SocialMediaCard className="scale-75" />
        </motion.div>
        
        <motion.div 
          className="absolute -bottom-16 -right-16 hidden lg:block z-10"
          initial={{ opacity: 0, rotate: 20 }}
          whileInView={{ opacity: 1, rotate: -10 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <PaperPinCard className="scale-75" />
        </motion.div>

        <div className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 rounded-3xl p-8 lg:p-16 border border-gray-200/20 shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-3">
                <Logo />
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight font-heading">
                Expert-led cybersecurity conferences and elite professional training.
              </h2>
            </motion.div>

            {/* Right Section - Links */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-8 lg:gap-12 lg:justify-end"
            >
              {Object.entries(footerData).map(([category, links]) => (
                <div key={category} className="space-y-4">
                  <h3 className="font-bold text-white text-lg">{category}</h3>
                  <ul className="space-y-3">
                    {links.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.path}
                          className="text-gray-300 hover:text-white transition-colors duration-200 text-sm lg:text-base"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bottom Section */}
          <div className="mt-12 pt-8 border-t border-gray-700/50">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
              <p className="text-gray-400 text-sm lg:text-base">
                © 2024 Xcon India LLC. All rights reserved.
              </p>
              
              <div className="flex gap-4">
                {[
                  { icon: Twitter, href: "https://twitter.com" },
                  { icon: Linkedin, href: "https://linkedin.com" },
                  { icon: Github, href: "https://github.com" },
                  { icon: Facebook, href: "https://facebook.com" },
                  { icon: Instagram, href: "https://instagram.com" },
                ].map(({ icon: Icon, href }, index) => (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link
                      href={href}
                      className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors duration-200 block text-gray-300 hover:text-white"
                    >
                      <Icon />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
