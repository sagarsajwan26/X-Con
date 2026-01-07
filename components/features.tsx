"use client";

import React from "react";
import Badge from "./ui/badge";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const Features = ({ className }: { className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className={cn(
        "flex flex-col items-center justify-center space-y-6 text-center max-w-none mx-auto w-full",
        className
      )}
    >
      <Badge>Global Events</Badge>
      <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent leading-tight font-heading">
        From Insight to Industry Authority
      </h1>
      <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-none leading-relaxed font-body">
        Our conferences provide the rare intersection of cutting-edge
        vulnerability research and strategic leadership insights.
      </p>
    </motion.div>
  );
};

export default Features;
