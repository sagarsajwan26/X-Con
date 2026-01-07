"use client";

import Image from "next/image";
import React from "react";
import { motion } from "motion/react";
import IconBoxHero from "./cards/iconBoxHero";
import { ContentCard } from "./cards/ContentCard";

const Grids = () => {
  const gridItems = [
    {
      image: "/assets/event-speaker.jpg",
      title: "Curated Sessions",
      description: "Access high-quality track recordings and technical whitepapers from global experts.",
      gradient: "from-orange-50 to-amber-50",
      delay: 0.1
    },
    {
      image: "/assets/event-training.jpg",
      title: "Expert Feedback", 
      description: "Direct interaction with speakers and trainers during live Q&A sessions.",
      gradient: "from-blue-50 to-indigo-50",
      delay: 0.2
    },
    {
      image: "/assets/event-audience.jpg",
      title: "Audience Engagement",
      description: "High-energy sessions with active participation and interactive discussions.",
      gradient: "from-slate-50 to-gray-100",
      delay: 0.3
    },
    {
      image: "/assets/event-group.jpg",
      title: "Seamless Networking",
      description: "Engage with peers through our integrated professional networking platforms.",
      gradient: "from-orange-50 to-amber-50",
      delay: 0.4
    }
  ];

  return (
    <div className="relative w-full max-w-none mx-auto px-4 sm:px-6 lg:px-8">
      {/* Floating Icon */}
      <motion.div 
        className="absolute -top-8 left-4 lg:left-20 z-20"
        initial={{ opacity: 0, rotate: -45, scale: 0.5 }}
        whileInView={{ opacity: 1, rotate: -15, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <IconBoxHero />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {gridItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: item.delay }}
            viewport={{ once: true }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className={`relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 ${item.gradient} rounded-3xl p-6 lg:p-8 border border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden backdrop-blur-sm`}
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full mb-6 overflow-hidden rounded-2xl shadow-md group-hover:shadow-lg transition-shadow duration-300">
              <Image
                src={item.image}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                alt={item.title}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>
            
            {/* Content */}
            <ContentCard
              title={item.title}
              description={item.description}
              className="text-gray-200"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Grids;
