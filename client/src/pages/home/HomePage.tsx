// import React from 'react'
import AboutSection from "../../sections/home/AboutSection";
// import FooterSection from "../../sections/FooterSection";
import HeroSection from "../../sections/home/HeroSection";
import ServiceSection from "../../sections/home/ServiceSection";
import TestimonialsSection from "../../sections/home/Testimonials";
import WhyChooseUs from "../../sections/home/whyChooseUs";

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <ServiceSection />
      <AboutSection />
      <WhyChooseUs />
      <TestimonialsSection />
      {/* <FooterSection /> */}
    </div>
  );
};

export default HomePage;
