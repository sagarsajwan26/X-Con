"use client";

import Image from "next/image";
import React from "react";
import { motion } from "motion/react";
import IconBoxHero from "./iconBoxHero";

const ProductPreview = (): JSX.Element => {
  return (
    <div className="w-full flex flex-col relative items-center justify-center h-screen overflow-hidden">
      <motion.div
        className="relative w-full h-full md:p-12 p-4 bg-gradient-to-b from-brand via-blue-600 to-black rounded-3xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute z-10 top-10 left-0 md:top-28 md:left-2 rotate-[-15.11deg]">
          <motion.div
            variants={{
              hidden: { opacity: 0, transform: "scale(0.8) rotate(10deg)" },
              visible: { opacity: 1, transform: "scale(1) rotate(0deg)" },
            }}
            initial="hidden"
            whileInView="visible"
            transition={{
              delay: 0.2,
              duration: 0.3,
              ease: "easeInOut",
            }}
          >
            <IconBoxHero />
          </motion.div>
        </div>
        <div className="absolute z-10 bottom-16 right-2 md:bottom-52 lg:bottom-96 md:right-0 rotate-[14deg]">
          <motion.div
            variants={{
              hidden: { opacity: 0, transform: "scale(0.8) rotate(10deg)" },
              visible: { opacity: 1, transform: "scale(1) rotate(0deg)" },
            }}
            initial="hidden"
            whileInView="visible"
            transition={{
              delay: 0.2,
              duration: 0.3,
              ease: "easeInOut",
            }}
          >
            <IconBoxHero />
          </motion.div>
        </div>
        <div className="relative flex items-center justify-center h-full p-4">
          <Image
            src="/assets/conference-hall.png"
            alt="preview image"
            width={1200}
            height={600}
            className="rounded-3xl w-full h-96 md:h-[500px] lg:h-[600px] object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default ProductPreview;
