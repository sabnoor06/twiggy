import React from "react";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const ProjectCard = ({ imgUrl, title, description, gitUrl, previewUrl }) => {
  return (
    <div className="rounded-xl overflow-hidden bg-white dark:bg-[#181818] border border-slate-200 dark:border-[#33353F] shadow-md dark:shadow-none transition-all duration-300 hover:shadow-xl group flex flex-col h-full">
      <div
        className="h-52 md:h-64 relative overflow-hidden bg-slate-100 dark:bg-[#232323]"
        style={{ background: `url(${imgUrl})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="overlay items-center justify-center absolute top-0 left-0 w-full h-full bg-slate-900/80 dark:bg-[#181818]/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex gap-4">
          <Link
            href={gitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 w-12 border-2 relative rounded-full border-slate-300 hover:border-white hover:scale-110 transition-all flex items-center justify-center group/link"
          >
            <CodeBracketIcon className="h-6 w-6 text-slate-300 group-hover/link:text-white transition-colors" />
          </Link>
          <Link
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 w-12 border-2 relative rounded-full border-slate-300 hover:border-white hover:scale-110 transition-all flex items-center justify-center group/link"
          >
            <EyeIcon className="h-6 w-6 text-slate-300 group-hover/link:text-white transition-colors" />
          </Link>
        </div>
      </div>
      <div className="py-6 px-5 flex flex-col flex-grow">
        <h5 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">{title}</h5>
        <p className="text-slate-600 dark:text-[#ADB7BE] text-sm leading-relaxed flex-grow">{description}</p>
      </div>
    </div>
  );
};

export default ProjectCard;
