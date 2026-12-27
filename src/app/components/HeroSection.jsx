"use client";
import React, { useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Link from "next/link";

const ProfileAvatar = () => {
  const [imgSrc, setImgSrc] = useState("/profile.jpg");
  return (
    <div className="rounded-full bg-gradient-to-tr from-primary-500 via-purple-500 to-secondary-500 p-[4px] w-[260px] h-[260px] lg:w-[380px] lg:h-[380px] relative shadow-2xl shadow-primary-500/25 group hover:scale-[1.02] transition-transform duration-300">
      <div className="rounded-full bg-slate-900 dark:bg-[#181818] w-full h-full relative overflow-hidden flex items-center justify-center">
        <img
          src={imgSrc}
          alt="Sabnoor Fatima Profile"
          onError={() => setImgSrc("/images/hero-image.png")}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="lg:py-16">
      <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="col-span-8 place-self-center text-center sm:text-left justify-self-start"
        >
          <h1 className="text-slate-900 dark:text-white mb-4 text-4xl sm:text-5xl lg:text-7xl lg:leading-tight font-extrabold transition-colors">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-600">
              Hello, I&apos;m{" "}
            </span>
            <br></br>
            <TypeAnimation
              sequence={[
                "Sabnoor Fatima",
                1000,
                "AI/ML Developer",
                1000,
                "Data Analyst",
                1000,
                "Full-Stack Developer",
                1000,
                "Software Engineer",
                1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </h1>
          <p className="text-slate-600 dark:text-[#ADB7BE] text-base sm:text-lg mb-6 lg:text-xl transition-colors leading-relaxed">
            Final year B.Tech student at IIT Patna (CPI: 7.88) with versatile expertise in AI/ML, Semantic Search, Full-Stack Web Development, and Business Intelligence. Experienced AI Developer at Outlier AI with a passion for building scalable, data-driven applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/#contact"
              className="px-8 py-3.5 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 hover:opacity-90 text-white font-semibold shadow-lg shadow-primary-500/25 transition-all text-center"
            >
              Hire Me
            </Link>
            <Link
              href="/Sabnoor_Fatima_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-[2px] rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 hover:opacity-90 transition-all text-center group"
            >
              <span className="block bg-white dark:bg-[#121212] text-slate-900 dark:text-white group-hover:bg-transparent group-hover:text-white font-semibold rounded-full px-8 py-3 transition-colors">
                Download CV
              </span>
            </Link>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="col-span-4 place-self-center mt-4 lg:mt-0 flex justify-center"
        >
          <ProfileAvatar />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
