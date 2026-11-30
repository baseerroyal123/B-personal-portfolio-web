import { useState } from 'react'
import react from 'react';
import './App.css'


const skills = [
  { name: "HTML5", icon: "🛡️" },
  { name: "CSS3", icon: "🔷" },
  { name: "JavaScript", icon: "🟨" },
  { name: "React.js", icon: "⚛️" },
  { name: "Tailwind CSS", icon: "🌊" },
  { name: "Responsive Design", icon: "🖥️" },
];

const projects = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio website.",
    image: "/assets/project-portfolio-preview.png",
    tags: ["React", "Tailwind CSS", "JS"],
    link: "#",
  },
  {
    title: "React Web Application",
    description: "A basic React project with modern UI.",
    image: "/assets/project-react-preview.png",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    link: "#",
  },
];

function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold text-white sm:text-4xl">
        {title}
        <span className="text-blue-500">.</span>
      </h2>
      <p className="mt-3 text-sm text-gray-400 sm:text-base">
        {subtitle}
      </p>
    </div>
  );
}

function App() {

  return (
    <div className="min-h-screen overflow-hidden bg-[#030b1b] text-white">

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-blue-900/40 bg-[#030b1b]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">

          <a href="#home" className="text-2xl font-extrabold tracking-wider">
            <span className="text-blue-500">B</span>ASEER
          </a>

          <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#home" className="transition hover:text-blue-400">Home</a>
            <a href="#about" className="transition hover:text-blue-400">About</a>
            <a href="#skills" className="transition hover:text-blue-400">Skills</a>
            <a href="#projects" className="transition hover:text-blue-400">Projects</a>
            <a href="#contact" className="transition hover:text-blue-400">Contact</a>
          </div>

          <a
            href="#contact"
            className="rounded-full border border-blue-500 px-5 py-2 text-sm font-semibold text-blue-400 transition hover:bg-blue-500 hover:text-white"
          >
            Hire Me
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-12"
      >
        <div className="relative z-10 order-2 lg:order-1">

          <p className="mb-5 inline-block rounded-full border border-blue-500/40 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            Welcome to my portfolio
          </p>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Muhammad
            <br />
            <span className="text-blue-500">Baseer</span>
          </h1>

          <h2 className="mt-5 text-xl font-semibold text-gray-200 sm:text-2xl">
            Frontend Developer
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-8 text-gray-400 sm:text-base">
            I am a passionate frontend developer focused on building
            modern, responsive and user-friendly web applications.
            I love turning creative ideas into beautiful digital
            experiences using React and Tailwind CSS.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-blue-600 px-7 py-3 font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="rounded-full border border-blue-500 px-7 py-3 font-semibold text-blue-400 transition hover:bg-blue-500 hover:text-white"
            >
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="mt-10 flex items-center gap-4">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-500/50 bg-blue-500/10 text-lg transition hover:bg-blue-600"
              aria-label="GitHub"
            >
              GH
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-500/50 bg-blue-500/10 text-lg font-bold transition hover:bg-blue-600"
              aria-label="LinkedIn"
            >
              in
            </a>

            <a
              href="https://t.me/"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-500/50 bg-blue-500/10 text-lg transition hover:bg-blue-600"
              aria-label="Telegram"
            >
              ➤
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative order-1 mx-auto w-full max-w-[480px] lg:order-2">
          <div className="absolute inset-0 rounded-full bg-blue-600/20 blur-[100px]" />

          <img
            src="/assets/hero-portrait-and-blue-backdrop.png"
            alt="Muhammad Baseer"
            className="relative z-10 mx-auto w-full object-contain"
          />
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-y border-blue-900/30 bg-[#071329] px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <img
              src="/assets/react-laptop-visual.png"
              alt="React development"
              className="w-full rounded-2xl"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">
              About <span className="text-blue-500">Me</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-400">
              My name is Muhammad Baseer. I am an aspiring full-stack
              developer with a strong interest in web development.
              I enjoy learning modern technologies and creating
              interactive websites.
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              Currently, I am focusing on JavaScript, React.js,
              Tailwind CSS and improving my frontend development
              skills while exploring backend development.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-block rounded-full bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-500"
            >
              Let's Connect
            </a>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">

          <SectionTitle
            title="My Skills"
            subtitle="Technologies and tools I use to build modern websites."
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex min-h-24 items-center justify-center gap-3 rounded-2xl border border-blue-900/70 bg-[#071529] p-4 transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:bg-blue-950/40"
              >
                <span className="text-2xl">{skill.icon}</span>
                <span className="text-xs font-semibold sm:text-sm">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-y border-blue-900/30 bg-[#071329] px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">

          <SectionTitle
            title="My Projects"
            subtitle="Some of my recent work and development practice."
          />

          <div className="grid gap-8 md:grid-cols-2">

            {projects.map((project) => (
              <div
                key={project.title}
                className="group overflow-hidden rounded-2xl border border-blue-900/60 bg-[#030b1b] transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-950/50"
              >
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-72"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-blue-500/40 bg-blue-500/10 px-3 py-1 text-xs text-blue-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    className="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
                  >
                    View Project
                    <span className="text-lg">↗</span>
                  </a>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">

          <SectionTitle
            title="Get In Touch"
            subtitle="Have a project or opportunity? Let's work together."
          />

          <p className="leading-8 text-gray-400">
            I am always interested in learning, collaborating and
            working on exciting web development projects.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="mt-8 inline-block rounded-full bg-blue-600 px-9 py-4 font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
          >
            Send Me an Email
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-900/40 bg-[#020817] px-5 py-8 text-center">

        <h2 className="text-xl font-bold">
          <span className="text-blue-500">B</span>ASEER
        </h2>

        <p className="mt-3 text-sm text-gray-500">
          Designed & Built by Muhammad Baseer
        </p>

        <p className="mt-2 text-xs text-gray-600">
          © {new Date().getFullYear()} All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default App
