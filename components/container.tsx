import React from "react";
import { cn } from "@/lib/utils";

export const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("px-1 md:px-2 max-w-9xl mx-auto", className)}>
      {children}
    </div>
  );
};
