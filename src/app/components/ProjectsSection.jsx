"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 7,
    title: "Aegis-AI – Governance Layer for Financial AI Agents",
    description: "Real-time <1ms proxy shield and control plane for financial AI agent fleets (Amex CodeStreet 2026 PS5). Features OPA/Rego deny-by-default policies, Redis atomic token buckets for spend caps, SHA-256 immutable audit chains, and an O(1) emergency kill switch.",
    image: "/images/projects/1.png",
    tag: ["All", "AI / ML", "Full-Stack Web"],
    gitUrl: "https://github.com/sabnoor06",
    previewUrl: "https://github.com/sabnoor06",
  },
  {
    id: 1,
    title: "Intelligent Candidate Discovery & Ranking System",
    description: "Dense semantic retrieval layer using FAISS vector databases & BGE embeddings across 100k+ candidates with LightGBM LambdaMART ranking model (NDCG@10: 0.879).",
    image: "/images/projects/1.png",
    tag: ["All", "AI / ML"],
    gitUrl: "https://github.com/sabnoor06/ResumeRanker",
    previewUrl: "https://github.com/sabnoor06/ResumeRanker",
  },
  {
    id: 2,
    title: "Marketing Analytics Data Warehouse & Dashboard",
    description: "Architected scalable SQL data warehouse with 20M+ records across 5+ fact tables. Developed Python ETL pipelines (95%+ accuracy) & interactive Power BI dashboards with 50+ DAX measures.",
    image: "/images/projects/2.png",
    tag: ["All", "Data Analytics"],
    gitUrl: "https://github.com/sabnoor06/data_analyst_portfolio",
    previewUrl: "https://github.com/sabnoor06/data_analyst_portfolio",
  },
  {
    id: 3,
    title: "Streamify – Real-Time Full-Stack Platform",
    description: "Scalable full-stack web application deployed on AWS EC2 with Docker containerization, supporting real-time communication via Stream SDK, secure JWT auth, and Node/Express REST APIs.",
    image: "/images/projects/3.png",
    tag: ["All", "Full-Stack Web"],
    gitUrl: "https://github.com/sabnoor06/Streamify",
    previewUrl: "https://github.com/sabnoor06/Streamify",
  },
  {
    id: 5,
    title: "AI-Assisted Enterprise Integration Prototype",
    description: "Enterprise prototype for automated integration and configuration presented at the Nucleus Software Hackathon 2026.",
    image: "/images/projects/5.png",
    tag: ["All", "AI / ML", "Full-Stack Web"],
    gitUrl: "https://github.com/sabnoor06",
    previewUrl: "https://github.com/sabnoor06",
  },
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects" className="py-12">
      <h2 className="text-center text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mt-4 mb-8 md:mb-12 transition-colors">
        Featured Projects
      </h2>
      <div className="flex flex-row justify-center items-center gap-2 py-6 flex-wrap">
        <ProjectTag
          onClick={handleTagChange}
          name="All"
          isSelected={tag === "All"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="AI / ML"
          isSelected={tag === "AI / ML"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Data Analytics"
          isSelected={tag === "Data Analytics"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Full-Stack Web"
          isSelected={tag === "Full-Stack Web"}
        />
      </div>
      <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.2 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
