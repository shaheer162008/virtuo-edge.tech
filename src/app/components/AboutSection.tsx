'use client';
import AOS from "aos";
import "aos/dist/aos.css";
import React, { useEffect } from "react";
import CountUp from "react-countup";

const stats = [
  {
    value: 20,
    suffix: "+",
    label: "Projects Delivered",
    color: "from-[#135ACD] to-[#FFFFFF]",
    textColor: "text-[#135ACD]",
  },
  {
    value: 5,
    suffix: "+",
    label: "Years Experience",
    color: "from-[#FFFFFF] to-[#135ACD]",
    textColor: "text-[#FFFFFF]",
  },
  {
    value: 100,
    suffix: "%",
    label: "Client Satisfaction",
    color: "from-[#135ACD] to-[#FFFFFF]",
    textColor: "text-[#135ACD]",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Support",
    color: "from-[#FFFFFF] to-[#135ACD]",
    textColor: "text-[#FFFFFF]",
  },
];

const AboutSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section
      id="about"
      className="relative bg-[#0f1419] py-16 px-4 md:px-6 lg:px-16 overflow-hidden text-white"
    >
      {/* Smooth Background Light */}
      <div className="absolute -right-40 top-1/3 w-[400px] h-[400px] rounded-full bg-[#135ACD]/8 blur-[100px] pointer-events-none" />

      <div className="relative z-10 container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Text Content */}
        <div>
          <h2 className="text-4xl lg:text-5xl font-semibold mb-6">
            About Our Company
          </h2>
          <p className="text-lg text-gray-300 mb-4">
            We are a team of passionate professionals dedicated to delivering
            innovative IT solutions. Our mission is to empower businesses with
            cutting-edge technology and exceptional service.
          </p>
          <p className="text-lg text-gray-300">
            With over 5 years of experience and 20+ successful projects, we
            strive to exceed client expectations and drive success.
          </p>
        </div>

        {/* Right Floating Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 place-items-center">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`relative rounded-xl p-[1px] bg-gradient-to-br ${stat.color} hover:scale-105 transition-transform duration-300`}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="bg-gradient-to-br from-[#1a2332] to-[#0f1419] backdrop-blur-md rounded-lg p-6 text-center w-[140px] h-[100px] flex flex-col items-center justify-center shadow-[0_0_20px_rgba(19,90,205,0.25)] border border-[#135ACD]/20">
                <h3 className={`text-2xl font-semibold mb-1 ${stat.textColor}`}>
                  <CountUp
                    end={stat.value}
                    duration={2}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                  {stat.suffix}
                </h3>
                <p className="text-sm text-gray leading-tight text-center">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;