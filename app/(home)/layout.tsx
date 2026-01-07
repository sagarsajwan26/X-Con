import { Container } from "@/components/container";
import { BackgroundStars } from "@/components/BackgroundStars";
import ScrollToTop from "@/components/ScrollToTop";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <BackgroundStars />
      <Container className="md:px-4 px-2 pt-6">
        {children}
      </Container>
      <ScrollToTop />
    </>
  );
};

export default Layout;
