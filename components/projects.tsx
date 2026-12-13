"use client";

import { ExternalLink, ArrowUpRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const projects = [
  {
    title: "Wasel Careers AI",
    subtitle: "Bilingual job search for Qatar and the GCC",
    description:
      "I built a job search platform in English and Arabic that checks vacancies from employer career pages and approved feeds. Candidates can compare jobs with their CV, save roles, track applications and prepare for interviews. Each listing links directly to the employer’s application page.",
    stack: ["Base44", "AI matching", "English and Arabic", "Mobile web"],
    link: "https://wasel-career-path.base44.app/",
    featured: true,
  },
  {
    title: "Zenith Chess",
    subtitle: "Online chess and a talking opponent",
    description:
      "I built a browser chess app with five difficulty levels, spoken commentary from the Knightmare engine and online rooms where friends can play for points. Players can request hints and review every move after a game. You can start playing without signing in.",
    stack: ["Base44", "Multiplayer", "Chess engine", "Voice commentary"],
    link: "https://airborne-zenith-chess-flow.base44.app/",
    featured: true,
  },
  {
    title: "KaziLens AI",
    subtitle: "Career Accelerator Marketplace",
    description:
      "Built AI-generated UI via Lovable.dev and refined into maintainable React components. Architected React Hook-based state management for AI responses and user sessions. Implemented custom exponential backoff to handle API rate limiting.",
    stack: ["React 19", "TypeScript", "Tailwind CSS", "Gemini 3 Pro", "Vercel"],
    link: "https://ai.studio/apps/drive/1qOfGp9SIIXmansG_BECWpvTmMLsR1xF8?fullscreenApplet=true",
    featured: true,
  },
  {
    title: "TalentAxis",
    subtitle: "Recruiting Agency Platform",
    description:
      "Refactored monolithic AI-generated files into Atomic Design components. Designed and parsed complex JSON schemas for jobs and candidates. Implemented Row-Level Security (RLS) and secure resume uploads.",
    stack: ["React 18", "TypeScript", "Bolt DB", "PostgreSQL", "Tailwind CSS"],
    link: "https://talentaxis-recruitment.bolt.host",
    featured: true,
  },
  {
    title: "FamCare",
    subtitle: "Remote Healthcare Marketplace",
    description:
      "Designed a 5-table relational schema for caregivers, jobs, and reviews. Integrated REST APIs and handled JSON rendering with graceful error handling. Delivered a mobile-first, responsive UI.",
    stack: ["React", "Supabase", "PostgreSQL", "Tailwind CSS"],
    link: "https://farmhealthcare.bolt.host",
  },
  {
    title: "Canadian Resume Builder",
    subtitle: "Resume Generation Tool",
    description:
      "Built a SPA for high-fidelity PDF and DOCX resume exports. Managed client-side state and layout performance optimization.",
    stack: ["React", "JavaScript", "Tailwind CSS", "html2canvas", "jsPDF"],
    link: "https://canadian-cv-builder-lbcb.bolt.host",
  },
  {
    title: "Paa Tech Kenya",
    subtitle: "Startup Showcase",
    description:
      "Generated UI using Lovable.dev and enhanced with advanced animations. Delivered a high-end, interactive brand experience.",
    stack: ["React", "Tailwind CSS", "GSAP", "tsparticles"],
    link: "https://paa-tech-kenya-showcase.lovable.app",
  },
  {
    title: "Follycle",
    subtitle: "Global Clinic Marketplace",
    description:
      "Built a complex filtering engine parsing JSON from 120+ clinics in 40+ countries. Implemented data transformation and error handling for inconsistent API data.",
    stack: ["React", "REST APIs", "Tailwind CSS"],
    link: "https://hair-transplant-mark-pkrq.bolt.host",
  },
  {
    title: "FoodShare",
    subtitle: "Resource Redistribution Platform",
    description:
      "Designed and built a full-stack platform with real-time donation tracking. Implemented secure authentication and scalable frontend architecture.",
    stack: ["React", "Node.js", "PostgreSQL", "Firebase Auth"],
    link: "https://foodshare-connect-community.lovable.app",
  },
];

export function Projects() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-24 scroll-mt-24">
      <div
        ref={ref}
        className={`scroll-animate ${isVisible ? "visible" : ""}`}
      >
        <h3 className="text-xs font-semibold tracking-widest text-muted-foreground mb-8 lg:hidden">
          PROJECTS
        </h3>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Featured Projects
          </h2>
          <p className="text-muted-foreground">
            AI-native applications built with modern React patterns
          </p>
        </div>

        <div className="space-y-4">
          {projects.map((project, index) => (
            <Link
              key={project.title}
              href={project.link}
              className={`group block p-6 rounded-xl bg-card/30 border border-border/50 hover:bg-card/70 hover:border-primary/30 transition-all duration-500 scroll-animate stagger-${Math.min(index + 1, 5)} ${isVisible ? "visible" : ""}`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                      {project.title}
                      <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                    </h4>
                    <p className="text-sm text-primary/80 font-medium">
                      {project.subtitle}
                    </p>
                  </div>
                  {project.featured && (
                    <Badge className="bg-primary/10 text-primary border border-primary/20 gap-1">
                      <Sparkles className="w-3 h-3" />
                      Featured
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="https://github.com"
            target="_blank"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            View more projects on GitHub
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
