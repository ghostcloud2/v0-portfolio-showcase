"use client";

import { Mail, MapPin, Phone, Send, MessageSquare, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { email, portfolioUrl } from "@/lib/contact-links";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function Contact() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="contact" className="py-24 scroll-mt-24">
      <div
        ref={ref}
        className={`scroll-animate ${isVisible ? "visible" : ""}`}
      >
        <h3 className="text-xs font-semibold tracking-widest text-muted-foreground mb-8 lg:hidden">
          CONTACT
        </h3>

        <div className="relative p-8 rounded-2xl bg-card/50 border border-border/50 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <div className="relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  {"Let's Connect"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {"I'm always open to new opportunities"}
                </p>
              </div>
            </div>

            <p className={`text-muted-foreground leading-relaxed max-w-md mb-8 scroll-animate stagger-1 ${isVisible ? "visible" : ""}`}>
              {"I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!"}
            </p>

            <div className={`space-y-4 mb-8 scroll-animate stagger-2 ${isVisible ? "visible" : ""}`}>
              <Link
                href={`mailto:${email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-all group"
              >
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-sm font-medium text-foreground">
                    Email
                  </span>
                  <span className="text-sm [overflow-wrap:anywhere]">{email}</span>
                </div>
              </Link>

              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-all group"
              >
                <div className="shrink-0 p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <ArrowUpRight aria-hidden="true" className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-sm font-medium text-foreground">
                    View my portfolio
                  </span>
                  <span className="text-sm">Projects and journal</span>
                </div>
              </a>

              <Link
                href="tel:+254748887180"
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-all group"
              >
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-sm font-medium text-foreground">
                    Phone
                  </span>
                  <span className="text-sm">+254 748 887 180</span>
                </div>
              </Link>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-sm font-medium text-foreground">
                    Location
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Nairobi, Kenya
                  </span>
                </div>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className={`bg-primary text-primary-foreground hover:bg-primary/90 gap-2 w-full sm:w-auto scroll-animate stagger-3 ${isVisible ? "visible" : ""}`}
            >
              <Link href={`mailto:${email}`}>
                <Send className="w-4 h-4" />
                Send Message
              </Link>
            </Button>
          </div>
        </div>

        <div className={`pt-12 text-center scroll-animate stagger-4 ${isVisible ? "visible" : ""}`}>
          <p className="text-xs text-muted-foreground">
            Designed & Built by Robinson Kipkemboi
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            English & Swahili (Fluent)
          </p>
        </div>
      </div>
    </section>
  );
}
