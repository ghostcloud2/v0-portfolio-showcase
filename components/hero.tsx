"use client";

import { useState, useEffect } from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Download, Sparkles, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import { email, portfolioUrl, resumeUrl } from "@/lib/contact-links";
import { LiveClock } from "@/components/live-clock";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const [typedText, setTypedText] = useState("");
  const fullText = "Frontend Developer";

  useEffect(() => {
    setMounted(true);
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) return null;

  return (
    <section className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Sidebar */}
      <div className="lg:w-1/2 lg:fixed lg:h-screen lg:overflow-y-auto lg:top-0 lg:left-0 flex flex-col justify-between p-8 lg:p-12 xl:p-16">
        <div>
          {/* Top bar with theme toggle and clock */}
          <div 
            className="flex items-center justify-between mb-8 animate-slide-up-stagger"
            style={{ animationDelay: "0.1s" }}
          >
            <LiveClock />
            <ThemeToggle />
          </div>

          {/* Profile Image with animated border */}
          <div 
            className="relative mb-8 group animate-pop-in"
            style={{ animationDelay: "0.2s" }}
          >
            {/* Animated rotating border */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary via-primary/50 to-primary animate-rotate-border opacity-75 blur-sm group-hover:opacity-100 transition-opacity" />
            <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-2xl overflow-hidden border-2 border-primary/30 bg-card">
              <Image
                src="/images/profile.jpg"
                alt="Robinson Kipkemboi"
                fill
                className="object-cover object-top group-hover:scale-110 transition-transform duration-700"
                priority
              />
              {/* Shimmer overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity" />
            </div>
            {/* Status indicator with glow */}
            <div className="absolute -bottom-2 -right-2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border shadow-lg animate-pop-in" style={{ animationDelay: "0.6s" }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-xs font-medium text-foreground">Available for work</span>
            </div>
          </div>

          {/* Name with animated underline */}
          <div className="animate-slide-up-stagger" style={{ animationDelay: "0.3s" }}>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground tracking-tight text-balance relative inline-block">
              Robinson Kipkemboi
              <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary/50 animate-underline-grow" style={{ animationDelay: "0.8s" }} />
            </h1>
          </div>
          
          {/* Typing animation for title */}
          <div className="animate-slide-up-stagger" style={{ animationDelay: "0.4s" }}>
            <h2 className="text-xl lg:text-2xl text-primary mt-3 font-medium flex items-center gap-2">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span className="border-r-2 border-primary pr-1">
                {typedText}
              </span>
            </h2>
          </div>
          
          <p 
            className="text-muted-foreground mt-4 max-w-md leading-relaxed text-pretty animate-slide-up-stagger"
            style={{ animationDelay: "0.5s" }}
          >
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
              ].map((item, index) => (
                <li 
                  key={item.label}
                  className="animate-slide-up-stagger"
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  <Link
                    href={item.href}
                    className="group flex items-center gap-4 text-muted-foreground hover:text-foreground transition-all duration-300"
                  >
                    <span className="h-px w-8 bg-muted-foreground group-hover:w-16 group-hover:bg-primary transition-all duration-300" />
                    <span className="text-xs font-semibold tracking-widest group-hover:translate-x-1 transition-transform duration-300">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom section */}
        <div>
          {/* Social Links */}
          <div className="flex items-center gap-5 mt-8 lg:mt-0 mb-6">
            {[
              { icon: Github, href: "https://github.com", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: Mail, href: `mailto:${email}`, label: "Email" },
            ].map((social, index) => (
              <Link
                key={social.label}
                href={social.href}
                target={social.label !== "Email" ? "_blank" : undefined}
                className="p-2.5 rounded-full bg-secondary/50 text-muted-foreground hover:text-primary-foreground hover:bg-primary transition-all duration-300 hover:scale-110 hover:rotate-6 animate-pop-in"
                style={{ animationDelay: `${1.2 + index * 0.1}s` }}
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </Link>
            ))}
          </div>

          {/* CTA Button with glow effect */}
          <div className="animate-slide-up-stagger" style={{ animationDelay: "1.5s" }}>
            <Button
              asChild
              className="relative bg-primary text-primary-foreground hover:bg-primary/90 gap-2 group overflow-hidden"
            >
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <Download className="w-4 h-4 group-hover:animate-bounce" />
                View CV
              </a>
            </Button>
          </div>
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

            <Button asChild className="relative z-10 gap-2">
              <a href={portfolioUrl} target="_blank" rel="noopener noreferrer">
                View my portfolio
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </Button>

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
        <a href={`mailto:${email}`}>{email}</a>
      </span>
    </div>
  );
}
