
import React from 'react'
import Button from "../component/Button";
import {
  ArrowRight,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import AnimatedBorderButton from "../component/AnimatedBorderButton";

const skills = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Supabase",
  "Tailwind CSS",
  "Shadcn UI",
  "SQL",
  "REST APIs",
  "Clerk Auth",
  "Groq AI",
  "GitHub",
  "Vercel",
  "Netlify",
  "Render",
];


const socials = [
  {
    Icon: Github,
    href: "https://github.com/y1179",
    label: "GitHub",
  },
  {
    Icon: Linkedin,
    href: "https://www.linkedin.com/in/yas-patle",
    label: "LinkedIn",
  },
  {
    Icon: Twitter,
    href: "https://twitter.com/YOUR_TWITTER_USERNAME",
    label: "Twitter",
  },
];

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Background Image & Gradient */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/hero-bg.jpg"
          alt="Hero background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Animated Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none [z-index:-5]">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-40"
            style={{
              backgroundColor: "var(--color-primary)",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface/50 border border-border text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Full Stack Developer • MERN Stack
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-200">
                Building scalable<br/><span className="text-primary glow-text">full stack</span><br/>
                {/* <br /> experiences with
                <br /> */}
                <span className="font-serif italic font-normal text-foreground">web applications.</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-400">
                Hi, I'm Yas Patle — a Full Stack Developer specializing in MERN stack applications.
                I have built production-grade projects including an AI-powered Resume Analyzer and a full-stack Job Portal using React.js, Node.js, MongoDB, Supabase, and AI API integration.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-600">
              {/* <Button size="lg" className="bg-primary text-white flex items-center gap-2">
                Let's Connect <ArrowRight className="w-5 h-5" />
              </Button> */}
              <a href="#contact">
                <Button
                  size="lg"
                  className="bg-primary text-white flex items-center gap-2"
                >
                  Let's Connect
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <a
                href="/YasPatle_SSTC_Resume.pdf"
                download="YasPatle_SSTC_Resume.pdf"
              >
                <AnimatedBorderButton>
                  <Download className="w-5 h-5" />
                  Download Resume
                </AnimatedBorderButton>
              </a>
              {/* <AnimatedBorderButton>
                <Download className="w-5 h-5" />
                Download CV
              </AnimatedBorderButton> */}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-800">
              <span className="text-sm text-muted-foreground">Follow me:</span>
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-full border border-border hover:bg-primary/10 hover:text-primary transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="relative animate-fade-in animation-delay-400">
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-primary/20 blur-3xl animate-pulse -z-10" />
              <div className="relative bg-surface border border-border rounded-3xl p-3 shadow-2xl">
                <img
                  src="/profile-photo.png"
                  alt="Profile"
                  className="w-full object-cover rounded-3xl"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 bg-surface border border-border rounded-xl px-4 py-3 animate-float shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-foreground">Available for work</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee Skills */}
        <div className="mt-24 animate-fade-in animation-delay-1000">
          <p className="text-sm text-muted-foreground mb-8 text-center uppercase tracking-widest">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden group">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
            <div className="flex animate-marquee whitespace-nowrap">
              {[...skills, ...skills].map((skill, idx) => (
                <span
                  key={idx}
                  className="text-2xl font-bold text-muted-foreground/30 px-12 hover:text-primary transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-1000">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;