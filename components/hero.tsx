"use client";

import { Github, Linkedin, Mail, MapPin, Phone, Download } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import { LiveClock } from "@/components/live-clock";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Sidebar */}
      <div className="lg:w-1/2 lg:fixed lg:h-screen lg:top-0 lg:left-0 flex flex-col justify-between p-8 lg:p-12 xl:p-16">
        <div className="animate-fade-in-up">
          {/* Top bar with theme toggle and clock */}
          <div className="flex items-center justify-between mb-8">
            <LiveClock />
            <ThemeToggle />
          </div>

          {/* Profile Image */}
          <div className="relative mb-8 group">
            <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-2xl overflow-hidden border-2 border-primary/20 group-hover:border-primary/50 transition-all duration-500">
              <Image
                src="/images/profile.jpg"
                alt="Robinson Kipkemboi"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
            {/* Status indicator */}
            <div className="absolute -bottom-2 -right-2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border shadow-lg">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-foreground">Available for work</span>
            </div>
          </div>

          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground tracking-tight text-balance">
            Robinson Kipkemboi
          </h1>
          <h2 className="text-xl lg:text-2xl text-primary mt-3 font-medium">
            Frontend Developer
          </h2>
          <p className="text-muted-foreground mt-4 max-w-md leading-relaxed text-pretty">
            I build AI-native, production-ready React applications with clean
            architecture and modern tooling.
          </p>

          {/* Navigation */}
          <nav className="mt-10 hidden lg:block">
            <ul className="space-y-4">
              {[
                { label: "ABOUT", href: "#about" },
                { label: "SKILLS", href: "#skills" },
                { label: "PROJECTS", href: "#projects" },
                { label: "EXPERIENCE", href: "#experience" },
                { label: "DOCUMENTS", href: "#documents" },
                { label: "CONTACT", href: "#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span className="h-px w-8 bg-muted-foreground group-hover:w-16 group-hover:bg-primary transition-all duration-300" />
                    <span className="text-xs font-semibold tracking-widest">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom section */}
        <div className="animate-slide-in-left" style={{ animationDelay: "0.3s" }}>
          {/* Social Links */}
          <div className="flex items-center gap-5 mt-8 lg:mt-0 mb-6">
            <Link
              href="https://github.com"
              target="_blank"
              className="p-2.5 rounded-full bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all hover:scale-110"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              className="p-2.5 rounded-full bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link
              href="mailto:r.kipkemboi.mutai@gmail.com"
              className="p-2.5 rounded-full bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all hover:scale-110"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </Link>
          </div>

          {/* CTA Button */}
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
          >
            <Link href="mailto:r.kipkemboi.mutai@gmail.com">
              <Download className="w-4 h-4" />
              Download Resume
            </Link>
          </Button>
        </div>
      </div>

      {/* Right Content - Welcome Section */}
      <div className="lg:w-1/2 lg:ml-auto flex items-center justify-center min-h-screen relative overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/3 left-1/4 w-48 h-48 bg-primary/10 rounded-full blur-2xl animate-float-delayed" />
          <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-primary/15 rounded-full blur-xl animate-pulse-glow" />
        </div>

        {/* Welcome Content */}
        <div className="relative z-10 text-center px-8 lg:px-16">
          {/* Animated welcome text */}
          <div className="space-y-6">
            <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                Hello there!
              </span>
            </div>
            
            <h2 
              className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground animate-fade-in-up text-balance"
              style={{ animationDelay: "0.4s" }}
            >
              Welcome to my{" "}
              <span className="text-primary relative">
                Portfolio
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 10C50 2 150 2 198 10"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="text-primary animate-pulse"
                  />
                </svg>
              </span>
            </h2>

            <p 
              className="text-lg lg:text-xl text-muted-foreground max-w-md mx-auto animate-fade-in-up text-pretty"
              style={{ animationDelay: "0.6s" }}
            >
              {"I'm glad you're here! Explore my work and let's create something amazing together."}
            </p>

            {/* Scroll indicator */}
            <div 
              className="flex flex-col items-center gap-3 mt-12 animate-fade-in-up"
              style={{ animationDelay: "0.8s" }}
            >
              <span className="text-sm text-muted-foreground font-medium tracking-wide">
                Scroll to explore
              </span>
              <div className="relative w-6 h-10 rounded-full border-2 border-primary/50 flex justify-center">
                <div className="absolute top-2 w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent" />
                <div className="w-2 h-2 border-r-2 border-b-2 border-primary/50 rotate-45 animate-bounce" style={{ animationDelay: "0.2s" }} />
              </div>
            </div>
          </div>

          {/* Floating tech icons */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-10 right-10 p-3 rounded-xl bg-card/80 border border-border shadow-lg animate-float opacity-60">
              <span className="text-2xl">{"⚛️"}</span>
            </div>
            <div className="absolute bottom-20 left-10 p-3 rounded-xl bg-card/80 border border-border shadow-lg animate-float-delayed opacity-60">
              <span className="text-2xl">{"🚀"}</span>
            </div>
            <div className="absolute top-1/3 left-5 p-3 rounded-xl bg-card/80 border border-border shadow-lg animate-pulse-glow opacity-60">
              <span className="text-2xl">{"💻"}</span>
            </div>
            <div className="absolute bottom-1/3 right-5 p-3 rounded-xl bg-card/80 border border-border shadow-lg animate-float opacity-60" style={{ animationDelay: "1s" }}>
              <span className="text-2xl">{"✨"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactInfo() {
  return (
    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
      <span className="flex items-center gap-2">
        <MapPin className="w-4 h-4" />
        Nairobi, Kenya
      </span>
      <span className="flex items-center gap-2">
        <Phone className="w-4 h-4" />
        +254 748 887 180
      </span>
      <span className="flex items-center gap-2">
        <Mail className="w-4 h-4" />
        r.kipkemboi.mutai@gmail.com
      </span>
    </div>
  );
}
