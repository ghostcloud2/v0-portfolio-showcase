"use client";

import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Briefcase, GraduationCap, Award } from "lucide-react";

export function Experience() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="py-24 scroll-mt-24">
      <div
        ref={ref}
        className={`scroll-animate ${isVisible ? "visible" : ""}`}
      >
        <h3 className="text-xs font-semibold tracking-widest text-muted-foreground mb-8 lg:hidden">
          EXPERIENCE
        </h3>
        <div className="space-y-12">
          {/* Work Experience */}
          <div className={`scroll-animate stagger-1 ${isVisible ? "visible" : ""}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Work Experience
              </h3>
            </div>

            <div className="group p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-300">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="sm:w-32 shrink-0">
                  <span className="text-xs text-primary font-semibold uppercase tracking-wider px-2 py-1 rounded-full bg-primary/10">
                    Sep — Dec 2025
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="text-foreground font-semibold text-lg">
                    ICT Officer Intern
                  </h4>
                  <p className="text-primary text-sm font-medium">
                    National Crime Research Center (NCRC)
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">
                    Nairobi, Kenya
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      Maintained and improved organizational web systems, fixing
                      logic and UI issues.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      Conducted manual, regression, and UAT testing using Jira.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      Actively developed digital research tools and performed
                      coding, data extraction, and data analysis.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      Participated in the development of organizational security
                      policies and cybersecurity procedures.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      Provided technical support to 20+ staff ensuring operational
                      uptime.
                    </li>
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {[
                      "Web Development",
                      "QA Testing",
                      "Jira",
                      "Data Analysis",
                      "IT Support",
                    ].map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-secondary/50 text-primary text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className={`scroll-animate stagger-2 ${isVisible ? "visible" : ""}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Education
              </h3>
            </div>

            <div className="space-y-4">
              <div className="group p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-300">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="sm:w-32 shrink-0">
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                      2021 — 2025
                    </span>
                  </div>
                  <div>
                    <h4 className="text-foreground font-semibold">
                      Bachelor of Science in Information Technology
                    </h4>
                    <p className="text-primary text-sm">Kabarak University</p>
                  </div>
                </div>
              </div>
              <div className="group p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-300">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="sm:w-32 shrink-0">
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                      2017 — 2021
                    </span>
                  </div>
                  <div>
                    <h4 className="text-foreground font-semibold">
                      Kenya Certificate of Secondary Education
                    </h4>
                    <p className="text-primary text-sm">Lelwak Boys High School</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className={`scroll-animate stagger-3 ${isVisible ? "visible" : ""}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Certifications
              </h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all">
                <span className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                <div>
                  <span className="text-foreground font-medium">
                    Certificate in Software Development
                  </span>
                  <p className="text-xs text-muted-foreground">
                    Python, Web Development, Dart, SQL - December 2023
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border/50">
                <span className="w-3 h-3 rounded-full bg-muted-foreground" />
                <div>
                  <span className="text-muted-foreground font-medium">
                    API Security Specialist
                  </span>
                  <p className="text-xs text-muted-foreground">
                    In Progress - APIsec University
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
