import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import HackathonsSection from "./components/HackathonsSection";
import EmailSection from "./components/EmailSection";
import Footer from "./components/Footer";
import AchievementsSection from "./components/AchievementsSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-50 dark:bg-[#121212] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <div className="container mt-24 mx-auto px-6 md:px-12 py-4">
        <HeroSection />
        <AchievementsSection />
        <AboutSection />
        <ProjectsSection />
        <HackathonsSection />
        <EmailSection />
      </div>
      <Footer />
    </main>
  );
}
