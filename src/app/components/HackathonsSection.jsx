"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const hackathonsData = [
  {
    id: 1,
    title: "Redrob \"India Runs\" Hackathon 2026",
    organizer: "Redrob AI & Hack2skill",
    timeline: "May 2026 – July 2026",
    prizePool: "₹50+ Lakh Prize Pool & PPI",
    description:
      "A premier nationwide open-boundary AI innovation challenge. Focused on crowdsourcing Next-Generation AI tools tailored for the Indian subcontinent, specifically revolutionizing candidate evaluation, intelligent candidate ranking, and automated skill assessments.",
    highlights: [
      "Data & AI Track Innovation",
      "Crowdsourced AI Evaluation Systems",
      "Direct Pre-Placement Opportunity",
    ],
    badgeColor: "from-purple-500 to-indigo-600",
  },
  {
    id: 2,
    title: "American Express CodeStreet 2026: Aegis-AI (PS5)",
    organizer: "American Express (HackerEarth)",
    timeline: "July 2026 – August 2026",
    prizePool: "Pre-Placement Interviews & Finale",
    description:
      "Architected 'Aegis-AI', a real-time <1ms governance proxy shield and control plane for financial AI agent fleets (Problem Statement 5). Prevents prompt injections and '$50,000 hallucinations' by enforcing deny-by-default OPA/Rego policies at the pre-execution tool-call boundary.",
    highlights: [
      "Dynamic Spend Caps & Redis Token Buckets",
      "Immutable SHA-256 Hash-Chained Audit Ledger",
      "O(1) Fleet-Wide Emergency Kill Switch & CISO Dashboard",
    ],
    badgeColor: "from-blue-500 to-cyan-500",
  },
  {
    id: 3,
    title: "Aspire For Her x Logitech: Women Who Master 2026",
    organizer: "Aspire For Her & Logitech",
    timeline: "July 2026 – September 2026",
    prizePool: "₹1,00,000 Winner Pool & Mentorship",
    description:
      "A national women-in-tech innovation challenge empowering women technologists in Generative AI. Leveraging AWS PartyRock to architect cutting-edge low-code/no-code AI solutions towards the Grand Finale at Logitech HQ in Chennai.",
    highlights: [
      "Generative AI & AWS PartyRock",
      "Zonal Round Competitor",
      "Logitech HQ Chennai Finale",
    ],
    badgeColor: "from-pink-500 to-rose-500",
  },
];

const HackathonsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="hackathons" className="py-12 md:py-20">
      <div className="text-center mb-12">
        <span className="text-sm font-semibold tracking-widest uppercase bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
          2026 Active Leadership & Competitions
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mt-2 transition-colors">
          Ongoing Hackathons & Innovation
        </h2>
        <p className="text-slate-600 dark:text-[#ADB7BE] max-w-2xl mx-auto mt-4 text-base md:text-lg transition-colors">
          Actively innovating and competing in India&apos;s most prestigious 2026 national hackathons, building next-generation AI and FinTech solutions.
        </p>
      </div>

      <ul ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {hackathonsData.map((hackathon, index) => (
          <motion.li
            key={hackathon.id}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.4, delay: index * 0.2 }}
            className="flex flex-col rounded-2xl bg-white dark:bg-[#181818] border border-slate-200 dark:border-[#33353F] p-6 shadow-md hover:shadow-xl dark:shadow-none transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group"
          >
            <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${hackathon.badgeColor}`} />

            <div className="flex justify-between items-start mt-2 mb-3">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-[#232323] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {hackathon.timeline}
              </span>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r from-primary-500/10 to-secondary-500/10 dark:from-primary-500/20 dark:to-secondary-500/20 text-primary-600 dark:text-primary-400 border border-primary-500/30">
                {hackathon.prizePool}
              </span>
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors mb-1">
              {hackathon.title}
            </h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4">
              Organized by {hackathon.organizer}
            </p>

            <p className="text-slate-600 dark:text-[#ADB7BE] text-sm leading-relaxed mb-6 flex-grow transition-colors">
              {hackathon.description}
            </p>

            <div className="border-t border-slate-100 dark:border-[#2a2b32] pt-4 mt-auto">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 block">
                Key Highlights
              </span>
              <ul className="space-y-1.5">
                {hackathon.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-center text-xs md:text-sm text-slate-700 dark:text-slate-300 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default HackathonsSection;
