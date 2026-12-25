"use client";

import { useState } from "react";
import {
  Code2,
  Sun,
  Moon,
  ArrowRight,
  GraduationCap,
  Zap,
  Folder,
  Atom,
} from "lucide-react";

// import { FaGithub, FaLinkedin } from "react-icons/fa";

const Home=()=> {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <main
      className={`min-h-screen transition-all duration-300 ${
        darkMode ? "bg-[#101426] text-white" : "bg-[#fcfcff] text-[#10172e]"
      }`}
    >
      {/* Navbar */}
      <nav className="px-5 md:px-10 pt-5">
        <div
          className={`max-w-[1450px] mx-auto flex items-center justify-between
          px-5 md:px-10 py-4 rounded-3xl shadow-sm border ${
            darkMode
              ? "bg-[#191f35] border-gray-700"
              : "bg-white border-violet-50"
          }`}
        >
          {/* Logo */}
          <a href="#home" className="flex items-center gap-4">
            <Code2 size={40} className="text-violet-600" />
            <span className="text-2xl font-bold">Dhruvi</span>
          </a>

          {/* Navigation */}
          <div className="hidden lg:flex items-center gap-10 font-medium">
            {["Home", "About", "Projects", "Skills", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`transition hover:text-violet-600 ${
                  item === "Home"
                    ? "text-violet-600 border-b-2 border-violet-600 pb-2"
                    : ""
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Social Links and Theme */}
          <div className="flex items-center gap-4 md:gap-7">
            <div
              className="hidden sm:flex items-center gap-5 border-l border-r
              border-violet-300 px-5"
            >
              <a
                href="https://github.com/Dhruvi-patel-30"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-violet-600 transition"
              >
                {/* <FaGithub size={25} /> */}
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  // className={className}
                  aria-hidden="true"
                >
                  <path d="M23.546 10.93L13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 0 1 2.327 2.341l2.66 2.66a1.838 1.838 0 0 1 1.9 3.039 1.837 1.837 0 0 1-2.6 0 1.846 1.846 0 0 1-.404-1.996l-2.48-2.48v6.53a1.838 1.838 0 1 1-1.512-.034V8.855a1.837 1.837 0 0 1-.998-2.41L7.63 3.713.452 10.89a1.55 1.55 0 0 0 0 2.187l10.48 10.48a1.55 1.55 0 0 0 2.186 0l10.43-10.43a1.55 1.55 0 0 0 0-2.196" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-blue-600 hover:text-violet-600 transition"
              >
                {/* <FaLinkedin size={25} /> */}
              </a>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              className="flex items-center gap-2 p-1 rounded-full
              bg-violet-100 border border-violet-200"
            >
              <span
                className={`p-2 rounded-full transition ${
                  !darkMode ? "bg-amber-300 text-white" : "text-gray-500"
                }`}
              >
                <Sun size={19} />
              </span>

              <span
                className={`p-2 rounded-full transition ${
                  darkMode ? "bg-violet-600 text-white" : "text-violet-500"
                }`}
              >
                <Moon size={19} />
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="max-w-[1450px] mx-auto px-6 md:px-12
        py-20 md:py-24 grid grid-cols-1 lg:grid-cols-2
        items-center gap-12"
      >
        {/* Left Content */}
        <div>
          <span
            className="inline-flex items-center gap-3 px-5 py-3
            rounded-full bg-violet-100 text-[#25205b] font-medium mb-8"
          >
            <span className="w-3 h-3 rounded-full bg-green-500" />
            Frontend Developer
          </span>

          <h1
            className="text-5xl md:text-7xl font-bold
            leading-[1.12] tracking-tight"
          >
            Hi, I'm <span className="text-violet-600">Dhruvi</span>
            <br />
            Frontend Developer
          </h1>

          <p
            className={`mt-8 text-lg md:text-2xl leading-relaxed
            max-w-xl ${darkMode ? "text-gray-300" : "text-gray-600"}`}
          >
            I build modern, responsive and user-friendly web applications using
            React.js and Next.js.
          </p>

          {/* Hero Buttons */}
          <div className="flex flex-wrap gap-4 mt-12">
            <a
              href="#projects"
              className="flex items-center gap-3 px-8 py-5
              bg-violet-600 hover:bg-violet-700 text-white
              rounded-full font-semibold text-lg transition"
            >
              View My Projects
              <ArrowRight size={22} />
            </a>

            <a
              href="https://github.com/Dhruvi-patel-30"
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-3 px-8 py-5
              border-2 border-violet-600 text-violet-600
              rounded-full font-semibold text-lg
              hover:bg-violet-600 hover:text-white transition`}
            >
              {/* <FaGithub size={25} /> */}
              GitHub
            </a>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="relative flex justify-center items-center py-10">
          <div
            className="absolute w-[300px] h-[300px]
            md:w-[450px] md:h-[450px] bg-violet-200
            rounded-full blur-3xl opacity-60"
          />

          <div className="relative w-full max-w-[600px]">
            {/* Decorative Circle */}
            <div
              className="absolute -top-12 right-5 w-72 h-72
              bg-violet-100 rounded-full -z-0"
            />

            {/* Laptop Screen */}
            <div
              className="relative z-10 bg-[#10172e]
              border-[8px] border-gray-700 rounded-t-2xl
              shadow-2xl px-5 md:px-12 py-16 md:py-24"
            >
              <div className="flex items-center justify-center gap-5 md:gap-10">
                <div className="flex flex-col items-center">
                  <Atom size={75} className="text-cyan-400 md:w-24 md:h-24" />
                  <span className="text-white mt-3 text-sm">React.js</span>
                </div>

                <div className="h-24 w-px bg-gray-500" />

                <div className="flex flex-col items-center">
                  <span
                    className="text-white text-3xl md:text-5xl
                    font-light"
                  >
                    NEXT<span className="text-sm">.js</span>
                  </span>
                  <span className="text-white mt-3 text-sm">Next.js</span>
                </div>
              </div>
            </div>

            {/* Laptop Base */}
            <div
              className="h-5 bg-gradient-to-b from-gray-300
              to-gray-500 rounded-b-xl shadow-xl"
            />

            <div
              className="w-1/3 h-2 bg-gray-400
              rounded-b-xl mx-auto"
            />
          </div>
        </div>
      </section>

      {/* Highlight Cards */}
      <section className="max-w-[1450px] mx-auto px-6 md:px-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Education */}
          <div
            className={`flex items-center gap-6 p-7 rounded-2xl
            border border-violet-200 ${darkMode ? "bg-[#191f35]" : "bg-white"}`}
          >
            <GraduationCap size={50} className="text-violet-600 shrink-0" />

            <div>
              <h3 className="text-xl font-bold">BCA Graduate</h3>
              <p className="text-gray-500">2023 – 2026</p>
            </div>
          </div>

          {/* Internship */}
          <div
            className={`flex items-center gap-6 p-7 rounded-2xl
            border border-violet-200 ${darkMode ? "bg-[#191f35]" : "bg-white"}`}
          >
            <Zap size={48} className="text-violet-600 shrink-0" />

            <div>
              <h3 className="text-xl font-bold">5 Months Internship</h3>
              <p className="text-gray-500">Frontend Development</p>
            </div>
          </div>

          {/* Projects */}
          <div
            className={`flex items-center gap-6 p-7 rounded-2xl
            border border-violet-200 ${darkMode ? "bg-[#191f35]" : "bg-white"}`}
          >
            <Folder size={48} className="text-violet-600 shrink-0" />

            <div>
              <h3 className="text-xl font-bold">3 Projects</h3>
              <p className="text-gray-500">Built with Modern Tech</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
export default Home;