
import React from "react";
import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    title: "Hirrd – Job Portal Web App",

    description:
      "A full stack job portal with role-based authentication, recruiter dashboards, job posting, resume uploads, and database integration using Supabase.",

    image: "/projects/project1.png",

    tags: [
      "React.js",
      "Tailwind CSS",
      "Supabase",
      "Clerk",
      "Shadcn UI",
      "Vercel",
    ],

    link: "https://job-find-two.vercel.app/",

    github: "https://github.com/y1179/job-find",
  },

  {
    title: "ResumeAI – AI Resume Analyzer",

    description:
      "An AI-powered platform that analyzes resumes against job descriptions using RAG, Pinecone vector search, and local embeddings to generate ATS scores, skill gaps, interview questions, preparation plans, and ATS-optimized resumes.",

    image: "/projects/project2.png",

    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Pinecone",
      "RAG",
      "Groq AI",
      "Render",
      "Netlify",
    ],

    link: "https://analyserresume.netlify.app/",

    github: "https://github.com/y1179",
  },

  {
    title: "CraveOn - MERN Food Delivery",

    description:
      "A full stack food delivery application with food browsing, categories, cart management, authentication, and REST API integration.",

    image: "/projects/project3.png",

    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
    ],

    link: "https://zeply-food-delivery.vercel.app/",

    github: "https://github.com/y1179/zeply-food-delivery",
  },

  {
    title: "Collaborative Code Editor",

    description:
      "A full stack collaborative code editor that allows multiple users to edit code in real-time with version control and integration using a REST API and MongoDB.",

    image: "/projects/project4.png",

    tags: [
        "React.js", "Node.js", "Express.js", "Socket.IO", "Yjs", "Monaco Editor", "Docker"
    ],

    link: "#",

    github: "https://github.com/y1179/collaborative-code-editor",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-16 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-14">

          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Projects
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that{" "}
            <span className="font-serif italic font-normal text-white">
              solve real-world problems.
            </span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of full stack applications I have built using
            React.js, Node.js, MongoDB, Supabase, and AI technologies.
          </p>

        </div>

        {/* Projects Grid - Exactly 4 Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">

          {projects.map((project, idx) => (

            <div
              key={project.title}
              className="group glass rounded-2xl overflow-hidden border border-transparent hover:border-primary/30 transition-all duration-300 animate-fade-in"
              style={{
                animationDelay: `${(idx + 1) * 100}ms`,
              }}
            >

              {/* Project Image */}
              <div className="relative overflow-hidden aspect-video">

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent opacity-70" />

                {/* Hover Buttons */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">

                  {/* Live Demo */}
                  {project.link !== "#" && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live demo`}
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  )}

                  {/* GitHub */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} GitHub repository`}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    <Github className="w-5 h-5" />
                  </a>

                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">

                {/* Title */}
                <div className="flex items-start justify-between gap-4 mb-3">

                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    className="w-5 h-5 flex-shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                  />

                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">

                  {project.tags.map((tag) => (

                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>

                  ))}

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;


