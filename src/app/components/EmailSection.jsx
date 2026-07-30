"use client";
import React, { useState } from "react";
import GithubIcon from "../../../public/github-icon.svg";
import LinkedinIcon from "../../../public/linkedin-icon.svg";
import Link from "next/link";
import Image from "next/image";

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };
    const JSONdata = JSON.stringify(data);
    const endpoint = "/api/send";

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSONdata,
    };

    const response = await fetch(endpoint, options);
    const resData = await response.json();

    if (response.status === 200) {
      console.log("Message sent.");
      setEmailSubmitted(true);
    }
  };

  return (
    <section
      id="contact"
      className="grid md:grid-cols-2 my-12 md:my-12 py-24 gap-8 relative"
    >
      <div className="bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/40 to-transparent rounded-full h-80 w-80 z-0 blur-lg absolute top-3/4 -left-4 transform -translate-x-1/2 -translate-1/2 pointer-events-none"></div>
      <div className="z-10">
        <span className="text-sm font-semibold tracking-widest uppercase bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
          Contact
        </span>
        <h5 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white my-2 transition-colors">
          Let&apos;s Connect
        </h5>
        <p className="text-slate-600 dark:text-[#ADB7BE] mb-6 max-w-md text-base leading-relaxed transition-colors">
          {" "}
          I&apos;m currently seeking new opportunities in AI/ML, Data Analytics, and Full-Stack Engineering. Whether you have an open role, a project idea, or just want to connect, my inbox is always open!
        </p>
        <div className="socials flex flex-row gap-4">
          <Link href="https://github.com/sabnoor06" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-slate-200 dark:bg-[#18191E] hover:bg-slate-300 dark:hover:bg-[#23242a] transition-all hover:scale-110">
            <Image src={GithubIcon} alt="Github Icon" className="w-6 h-6 dark:invert-0 invert" />
          </Link>
          <Link href="https://linkedin.com/in/sabnoor-fatima" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-slate-200 dark:bg-[#18191E] hover:bg-slate-300 dark:hover:bg-[#23242a] transition-all hover:scale-110">
            <Image src={LinkedinIcon} alt="Linkedin Icon" className="w-6 h-6 dark:invert-0 invert" />
          </Link>
          <Link href="https://leetcode.com/u/sabnoor06/" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-slate-200 dark:bg-[#18191E] hover:bg-slate-300 dark:hover:bg-[#23242a] transition-all hover:scale-110 flex items-center justify-center">
             <svg className="w-5 h-5 text-slate-800 dark:text-white" viewBox="0 0 24 24" fill="currentColor">
               <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.939 5.939 0 0 0 1.271 1.543l1.833 1.393.18.12 1.637.892c.626.335 1.488.58 2.385.738a8.31 8.31 0 0 0 2.658-.086 7.425 7.425 0 0 0 2.275-.826 6.74 6.74 0 0 0 1.634-1.26l.462-.533 3.655-4.225a1.336 1.336 0 0 0 .093-1.635 1.341 1.341 0 0 0-1.127-.604H12.637l.465-1.17 1.536-3.86.376-.948h5.361a1.365 1.365 0 0 0 1.319-1.025 1.365 1.365 0 0 0-.256-1.328L14.475.448a1.374 1.374 0 0 0-.992-.448z" />
             </svg>
          </Link>
        </div>
      </div>
      <div className="z-10">
        {emailSubmitted ? (
          <div className="p-6 rounded-2xl bg-green-500/10 border border-green-500/30 text-green-600 dark:text-green-400 font-medium text-center">
            <p className="text-lg font-bold mb-1">Message Sent Successfully! 🎉</p>
            <p className="text-sm">Thank you for reaching out, Sabnoor will get back to you shortly.</p>
          </div>
        ) : (
          <form className="flex flex-col gap-5 p-6 rounded-2xl bg-white dark:bg-[#18191E] border border-slate-200 dark:border-[#33353F] shadow-lg dark:shadow-none transition-colors" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="text-slate-900 dark:text-white block mb-2 text-sm font-medium transition-colors"
              >
                Your Email
              </label>
              <input
                name="email"
                type="email"
                id="email"
                required
                className="bg-slate-50 dark:bg-[#121212] border border-slate-300 dark:border-[#33353F] placeholder-slate-400 dark:placeholder-[#9CA2A9] text-slate-900 dark:text-gray-100 text-sm rounded-xl block w-full p-3 focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="sabnoor.fatima06@gmail.com"
              />
            </div>
            <div>
              <label
                htmlFor="subject"
                className="text-slate-900 dark:text-white block text-sm mb-2 font-medium transition-colors"
              >
                Subject
              </label>
              <input
                name="subject"
                type="text"
                id="subject"
                required
                className="bg-slate-50 dark:bg-[#121212] border border-slate-300 dark:border-[#33353F] placeholder-slate-400 dark:placeholder-[#9CA2A9] text-slate-900 dark:text-gray-100 text-sm rounded-xl block w-full p-3 focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="Job Opportunity / Collaboration"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="text-slate-900 dark:text-white block text-sm mb-2 font-medium transition-colors"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                rows={4}
                className="bg-slate-50 dark:bg-[#121212] border border-slate-300 dark:border-[#33353F] placeholder-slate-400 dark:placeholder-[#9CA2A9] text-slate-900 dark:text-gray-100 text-sm rounded-xl block w-full p-3 focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="Hi Sabnoor, I'd love to connect regarding..."
              />
            </div>
            <button
              type="submit"
              className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:opacity-90 text-white font-semibold py-3 px-5 rounded-xl w-full shadow-md transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default EmailSection;
