import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

export const Logo = ({
  className,
  src = "/assets/logo.png",
}: {
  className?: string;
  src?: string;
}) => {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <Image
        src={src}
        alt="Xcon India Logo"
        width={125}
        height={125}
        className="object-contain"
      />
    </div>
  );
};
