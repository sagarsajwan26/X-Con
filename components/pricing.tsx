"use client";

import { cn } from "@/lib/utils";
import React from "react";
import { CheckIcon } from "./icons";
import IconBoxHero from "./cards/iconBoxHero";
import { motion } from "motion/react";

const Pricing = (): JSX.Element => {
  return (
    <div className="w-full flex items-center justify-center">
      <div className="w-full flex flex-col lg:flex-row lg:flex items-center justify-center  space-x-0 lg:space-x-10 space-y-10 lg:space-y-0">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="h-[600px] md:h-[850px] w-full bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-3xl p-6 lg:p-8 xl:p-16 border border-gray-700/50"
        >
          <span className="text-white font-semibold text-lg">Individual</span>
          <div className="flex items-end gap-1 my-9">
            <span className="text-gray-400 font-semibold">$</span>
            <span className="text-4xl md:text-7xl text-white -mb-1 font-bold">
              99
            </span>
            <span className="text-gray-400">/pass</span>
          </div>
          <Button variant="primary" className="my-10">
            Get Started
          </Button>
          <div className="space-y-2">
            {[
              "Access to all general sessions",
              "Digital conference recordings",
              "Public networking lounge access",
              "Community forum membership",
              "Professional certificate",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckIcon color="#ffffff" />
                <p className="text-sm md:text-base mt-1 text-gray-300 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="relative h-[1050px] w-full my-16 md:my-0 bg-brand rounded-3xl p-6 lg:p-8 xl:p-16 border shadow-[0px_10px_23px_0px_#0000001a,0px_41px_41px_0px_#00000017,0px_92px_55px_0px_#0000000d,0px_164px_66px_0px_#00000003,0px_257px_72px_0px_#00000000]"
        >
          <div className="flex items-center justify-between">
            <span className="text-white text-lg font-semibold">Professional</span>
            <div className="bg-black py-1 px-3 rounded-full">Featured</div>
          </div>
          <div className="flex items-end gap-1 my-9">
            <span className="text-white font-semibold">$</span>
            <span className="text-4xl md:text-4xl md:text-7xl text-white -mb-1 font-bold">
              299
            </span>
            <span className="text-white font-bold">/pass</span>
          </div>
          <Button variant="secondary" className="my-10">
            Upgrade Pass
          </Button>
          <div className="space-y-3">
            {[
              "Full conference access",
              "One professional technical training lab",
              "VIP networking sessions",
              "Priority access to session archives",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1">
                <CheckIcon textColor="#2BC8FD" color="#ffffff" />
                <p className="text-white text-sm md:text-base mt-0.5">{item}</p>
              </div>
            ))}
          </div>
          <Saprator className="my-16" />
          <div className="space-y-3">
            {[
              "Executive summary reports",
              "Exclusive Q&A with speakers",
              "Premium event merchandise",
              "On-site lunch and refreshments",
              "Everything in Individual",
              "Flexible registration transfer",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1">
                <CheckIcon textColor="#2BC8FD" color="#ffffff" />
                <p className="text-white text-sm md:text-base mt-1">{item}</p>
              </div>
            ))}
          </div>

          <div className="absolute md:-top-20 -top-8 md:-right-6 right-0 rotate-[-15deg]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.5 }}
            >
              <IconBoxHero />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="h-[800px] md:h-[850px] w-full bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-3xl p-6 lg:p-8 xl:p-16 border border-gray-700/50"
        >
          <span className="text-white font-semibold text-lg">Enterprise</span>
          <div className="flex items-end gap-1 my-9">
            <span className="text-gray-400 font-semibold">$</span>
            <span className="text-4xl md:text-7xl text-white -mb-1 font-bold">
              1490
            </span>
            <span className="text-gray-400">/pass</span>
          </div>
          <Button variant="primary" className="my-10">
            Contact Sales
          </Button>
          <div className="space-y-2">
            {[
              "Executive briefing sessions",
              "Private CISO roundtable",
              "Corporate branding opportunities",
              "On-site executive suite access",
              "Dedicated account manager",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckIcon color="#ffffff" />
                <p className="text-sm md:text-base mt-1 text-gray-300 font-medium">{item}</p>
              </div>
            ))}
          </div>

          <Saprator />
          <div className="space-y-2">
            {["Everything in Professional", "Group discounts available"].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckIcon color="#0EA5E9" />
                <p className="text-sm md:text-base mt-1 text-gray-300 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Pricing;

const Button = ({
  children,
  variant,
  className,
}: {
  children: React.ReactNode;
  variant: "primary" | "secondary";
  className?: string;
}) => {
  return (
    <button
      style={{ boxShadow: "0px 4px 14.8px rgba(0, 0, 0, 0.2)" }}
      className={cn(
        "flex items-center justify-center w-full h-10 rounded-2xl p-6 font-medium text-lg font-body",
        variant === "primary"
          ? "bg-gradient-to-b border border-blue-500/50 from-blue-600 to-brand text-white shadow-[0_4px_20px_rgba(0,123,255,0.3)] hover:shadow-[0_4px_30px_rgba(0,123,255,0.5)] transition-all duration-300"
          : "bg-white text-black",
        className
      )}
    >
      {children}
    </button>
  );
};

const Saprator = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center my-14",
        className
      )}
    >
      <div className="w-full h-0.5 bg-gray-600"></div>
      <div className="absolute left-1/2 flex items-center justify-center size-6 rounded-full bg-gray-700 text-gray-300 -ml-2 text-2xl shadow-lg">
        <span className="-mt-1">+</span>
      </div>
    </div>
  );
};
