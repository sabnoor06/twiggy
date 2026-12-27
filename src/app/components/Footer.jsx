import React from "react";

const Footer = () => {
  return (
    <footer className="footer border z-10 border-t-slate-200 dark:border-t-[#33353F] border-l-transparent border-r-transparent bg-white dark:bg-[#121212] transition-colors duration-300">
      <div className="container p-8 md:p-12 flex flex-col sm:flex-row justify-between items-center gap-4 mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-500 to-secondary-500 p-[2px] flex items-center justify-center">
            <span className="text-white font-bold text-xs">SF</span>
          </div>
          <span className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
            Sabnoor Fatima
          </span>
        </div>
        <p className="text-slate-500 dark:text-slate-500 text-sm">
          © {new Date().getFullYear()} Sabnoor Fatima. Built with Next.js & Tailwind CSS. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
