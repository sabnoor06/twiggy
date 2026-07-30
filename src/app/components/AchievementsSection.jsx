"use client";
import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const AnimatedNumbers = dynamic(
  () => {
    return import("react-animated-numbers");
  },
  { ssr: false }
);

const achievementsList = [
  {
    metric: "Codeforces Rating (Expert)",
    value: "1620",
  },
  {
    metric: "LeetCode Rating",
    value: "1570",
  },
  {
    prefix: "AIR ",
    metric: "Amazon ML Challenge (80k+ users)",
    value: "500",
  },
  {
    prefix: "Top ",
    metric: "Code Divas Finalist (72k+ users)",
    value: "100",
  },
  {
    metric: "AI Solutions Validated",
    value: "200",
    postfix: "+",
  },
];

const AchievementsSection = () => {
  return (
    <div id="cp" className="py-8 px-4 sm:py-16 xl:px-16">
      <div className="border border-slate-200 dark:border-[#33353F] rounded-2xl py-8 px-6 md:px-12 bg-white/50 dark:bg-[#181818]/50 backdrop-blur-sm shadow-md dark:shadow-none mb-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center justify-between text-center">
          {achievementsList.map((achievement, index) => {
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-2"
              >
                <h2 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold flex flex-row items-center">
                  {achievement.prefix}
                  <AnimatedNumbers
                    includeComma
                    animateToNumber={parseInt(achievement.value)}
                    locale="en-US"
                    className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold"
                    configs={(_, index) => {
                      return {
                        mass: 1,
                        friction: 100,
                        tensions: 140 * (index + 1),
                      };
                    }}
                  />
                  {achievement.postfix}
                </h2>
                <p className="text-slate-600 dark:text-[#ADB7BE] text-xs sm:text-sm font-medium mt-1">{achievement.metric}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Competitive Programming & Problem Solving Spotlight */}
      <div className="border border-slate-200 dark:border-[#33353F] rounded-2xl p-8 md:p-10 bg-gradient-to-br from-white via-slate-50 to-purple-50/30 dark:from-[#181818] dark:via-[#1a1a24] dark:to-[#181818] shadow-lg dark:shadow-none flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="md:max-w-2xl text-left">
          <div className="inline-block px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-600 dark:text-primary-400 text-xs font-bold tracking-wider uppercase mb-3">
            Algorithmic Mastery
          </div>
          <h3 className="text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Competitive Programming & Problem Solving
          </h3>
          <p className="text-slate-600 dark:text-[#ADB7BE] text-base md:text-lg leading-relaxed mb-4">
            As a <strong className="text-slate-900 dark:text-white font-semibold">Codeforces Expert (Max Rating: 1620)</strong> and active algorithmic problem solver on <strong className="text-slate-900 dark:text-white font-semibold">LeetCode (Rating: 1570)</strong>, I specialize in advanced Data Structures, Dynamic Programming, and Graph Theory. 
          </p>
          <p className="text-slate-600 dark:text-[#ADB7BE] text-base md:text-lg leading-relaxed">
            My competitive programming foundation drives my ability to write highly optimized, low-latency production code. Having ranked <strong className="text-slate-900 dark:text-white font-semibold">Top 100 nationally in BNY Mellon&apos;s Code Divas</strong> (from 72,000+ engineers) and <strong className="text-slate-900 dark:text-white font-semibold">AIR &lt; 500 in Amazon&apos;s ML Challenge</strong> (from 80,000+ competitors), I thrive in high-pressure computational challenges.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-4 w-full md:w-auto flex-shrink-0">
          <Link
            href="https://codeforces.com/profile/sabnoor06"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 text-center flex items-center justify-center gap-2 group"
          >
            <span>Codeforces Profile</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
          <Link
            href="https://leetcode.com/u/sabnoor06/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 text-center flex items-center justify-center gap-2 group"
          >
            <span>LeetCode Profile</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AchievementsSection;
