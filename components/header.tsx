"use client";

import React from "react";
import Badge from "./ui/badge";
import { cn } from "@/lib/utils";

const Header = ({
  className,
  title = "Features that will make your life easier",
  subtitle = "Streamline your hiring process with powerful tools for sourcing, evaluating, and onboarding top talent - all in one platform.",
  badge = "Products",
}: {
  className?: string;
  title?: string;
  subtitle?: string;
  badge?: string;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center space-y-6 text-center max-w-none mx-auto w-full",
        className
      )}
    >
      <Badge>{badge}</Badge>
      <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent leading-tight font-heading">
        {title}
      </h1>
      <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-none leading-relaxed font-body">
        {subtitle}
      </p>
    </div>
  );
};

export default Header;
