"use client";
import React, { useTransition, useState } from "react";
import TabButton from "./TabButton";

const ProfileImageAbout = () => {
  const [imgSrc, setImgSrc] = useState("/profile.jpg");
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-[#33353F] bg-gradient-to-br from-primary-500/10 to-secondary-500/10 p-2 group">
      <div className="rounded-xl overflow-hidden aspect-square bg-slate-100 dark:bg-[#181818]">
        <img
          src={imgSrc}
          alt="Sabnoor Fatima About"
          onError={() => setImgSrc("/images/about-image.png")}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </div>
  );
};

const TAB_DATA = [
  {
    title: "AI / ML & Semantic Search",
    id: "aiml",
    content: (
      <ul className="list-disc pl-4 space-y-1.5 text-slate-700 dark:text-[#ADB7BE]">
        <li><strong className="text-slate-900 dark:text-white">Machine Learning & AI:</strong> LightGBM, Scikit-Learn, Generative AI, Prompt Engineering, RAG</li>
        <li><strong className="text-slate-900 dark:text-white">Semantic Search & NLP:</strong> FAISS Vector Databases, BGE Embeddings, Sentence-Transformers, spaCy</li>
        <li><strong className="text-slate-900 dark:text-white">Frameworks & Tools:</strong> LangChain, CrewAI, OpenAI APIs, ONNX Inference</li>
        <li><strong className="text-slate-900 dark:text-white">Languages:</strong> Python, C++</li>
      </ul>
    ),
  },
  {
    title: "Data Analytics & BI",
    id: "analytics",
    content: (
      <ul className="list-disc pl-4 space-y-1.5 text-slate-700 dark:text-[#ADB7BE]">
        <li><strong className="text-slate-900 dark:text-white">BI & Visualization:</strong> Power BI (50+ DAX measures), Excel, Interactive Dashboarding</li>
        <li><strong className="text-slate-900 dark:text-white">Data Engineering:</strong> Scalable SQL Data Warehousing (20M+ records), Python ETL Pipelines</li>
        <li><strong className="text-slate-900 dark:text-white">Databases & Quality:</strong> PostgreSQL, MySQL, Relational Databases, Automated Data Validation</li>
        <li><strong className="text-slate-900 dark:text-white">Business Analysis:</strong> Stakeholder Reporting, Trend Analysis, Requirements Gathering</li>
      </ul>
    ),
  },
  {
    title: "Full-Stack & Cloud",
    id: "web",
    content: (
      <ul className="list-disc pl-4 space-y-1.5 text-slate-700 dark:text-[#ADB7BE]">
        <li><strong className="text-slate-900 dark:text-white">Frontend & Backend:</strong> React.js, Next.js, Node.js, Express.js, JavaScript, RESTful APIs, JWT Auth</li>
        <li><strong className="text-slate-900 dark:text-white">Cloud & DevOps:</strong> AWS (EC2, S3, Lambda, Athena), Docker Containerization, CI/CD (GitHub Actions)</li>
        <li><strong className="text-slate-900 dark:text-white">Databases & Tools:</strong> MongoDB, Git/GitHub, Linux/Unix, Bash Scripting</li>
        <li><strong className="text-slate-900 dark:text-white">Practices:</strong> OOP, Agile Development, Unit Testing, Middleware Pipelines</li>
      </ul>
    ),
  },
  {
    title: "Education & Roles",
    id: "education",
    content: (
      <ul className="list-disc pl-4 space-y-3 text-slate-700 dark:text-[#ADB7BE]">
        <li>
          <strong className="text-slate-900 dark:text-white text-base">Indian Institute of Technology (IIT) Patna</strong>
          <br />
          <span className="text-sm font-medium">B.Tech (Nov 2022 - May 2026) | CPI: 7.88</span>
        </li>
        <li>
          <strong className="text-slate-900 dark:text-white text-base">Outlier AI</strong> — <em>AI Developer & Model Trainer</em>
          <br />
          <span className="text-sm font-medium">Evaluated 200+ AI solutions & trained frontier models (Jan 2025 - Present)</span>
        </li>
        <li>
          <strong className="text-slate-900 dark:text-white text-base">Training and Placement Cell, IIT Patna</strong> — <em>Core Team Member</em>
          <br />
          <span className="text-sm font-medium">Built recruitment analytics dashboards & outreach strategies (May 2024 - Sept 2024)</span>
        </li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("aiml");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-slate-900 dark:text-white transition-colors duration-300 py-12" id="about">
      <div className="md:grid md:grid-cols-12 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <div className="col-span-5 mb-8 md:mb-0">
          <ProfileImageAbout />
        </div>
        <div className="col-span-7 text-left flex flex-col h-full">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">About Me</h2>
          <p className="text-slate-600 dark:text-[#ADB7BE] text-base lg:text-lg leading-relaxed mb-6">
            I am a versatile AI/ML Developer, Data Analyst, and Full-Stack Web Developer with a strong analytical foundation from IIT Patna. My expertise spans building dense semantic search engines with FAISS and LightGBM, architecting 20M+ record SQL data warehouses with Power BI dashboards, and deploying scalable full-stack applications on AWS and Docker. Currently, I work as an AI Developer at Outlier AI, evaluating complex AI code solutions and training frontier LLMs. I am passionate about solving challenging problems at the intersection of Artificial Intelligence, Data Engineering, and modern Web Technologies.
          </p>
          <div className="flex flex-row justify-start border-b border-slate-200 dark:border-[#33353F] pb-2 flex-wrap gap-2">
            <TabButton
              selectTab={() => handleTabChange("aiml")}
              active={tab === "aiml"}
            >
              {" "}
              AI / ML{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("analytics")}
              active={tab === "analytics"}
            >
              {" "}
              Data Analytics{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("web")}
              active={tab === "web"}
            >
              {" "}
              Full-Stack & Cloud{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}
            >
              {" "}
              Education & Roles{" "}
            </TabButton>
          </div>
          <div className="mt-6">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
