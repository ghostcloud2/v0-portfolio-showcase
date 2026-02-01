"use client";

import { useState } from "react";
import { Award, FileText, X, ChevronRight, Eye, Download, FileUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import Link from "next/link";

const documents = [
  {
    id: "recommendation",
    title: "Recommendation Letter",
    organization: "National Crime Research Centre",
    description:
      "Official recommendation letter highlighting research skills, problem-solving abilities, and professional conduct during the industrial attachment.",
    date: "November 2025",
    icon: FileText,
    pdfUrl: "/documents/recommendation-letter.pdf",
    highlights: [
      "Excellent communication skills",
      "Strong analytical abilities",
      "Team collaboration",
      "Completes assignments on time",
    ],
    content: `REPUBLIC OF KENYA
NATIONAL CRIME RESEARCH CENTRE
Fighting Crime Through Research

TO WHOM IT MAY CONCERN
Date: 24th November, 2025

RE: RECOMMENDATION FOR ROBINSON KIPKEMBOI ID NO.39788573

It is with great pleasure and honor that I am writing this recommendation for the above named person. Robinson is known to me from the time we engaged him to undertake his industrial attachment from 8th September, 2025 - 24th November, 2025 which he completed successfully.

Robinson is Pursuing a Bachelor of Science in Information Technology from Kabarak University. He was taken through crime research processes and while at the Centre he assisted the organization in a number of research, while actively developing research tools, data collection, data analysis, data coding, data extraction and other duties at the center. He actively participated in developing security policies and cybersecurity procedures.

He is equipped with great research, excellent communication skills, analytical, problem-solving skills and interpersonal skills, team work and collaboration and above all he completes his assignments on time and without constant supervisions. He takes great interest in crime research.

Robinson does his work exceptionally well as he is honest, reliable, competent, respects authority and is highly professional. He also values teamwork and is a great team player. NCRC highly recommends him to your organization as an excellent fit for you.

RONALD RUWA
FOR: DIRECTOR/CEO
NATIONAL CRIME RESEARCH CENTRE`,
  },
  {
    id: "certificate",
    title: "Software Development Certificate",
    organization: "Training Institute",
    description:
      "16-week comprehensive program covering Python, Web Development, Dart Programming, Database Design with SQL, and Soft Skills.",
    date: "December 2023",
    icon: Award,
    pdfUrl: "/documents/software-development-certificate.pdf",
    highlights: [
      "Python Programming",
      "Web Development",
      "Dart Programming",
      "Database Design & SQL",
    ],
    content: `CERTIFICATE OF COMPLETION

This is to certify that

Robinson Kipkemboi

Successfully completed a 16 week program in Software Development covering:

- Python Programming
- Web Development
- Dart Programming
- Database Design & Programming with SQL
- Business Communication Skills & Entrepreneurship (Soft Skills)
- Computing Essentials

With specialization in Web Development

December 2023`,
  },
];

export function Documents() {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const { ref, isVisible } = useScrollAnimation();

  const selectedDocument = documents.find((doc) => doc.id === selectedDoc);

  const handleCloseModal = () => {
    setSelectedDoc(null);
    setShowPdfViewer(false);
  };

  return (
    <section id="documents" className="py-24 scroll-mt-24">
      <div
        ref={ref}
        className={`scroll-animate ${isVisible ? "visible" : ""}`}
      >
        <h3 className="text-xs font-semibold tracking-widest text-muted-foreground mb-8 lg:hidden">
          DOCUMENTS
        </h3>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Credentials & Documents
          </h2>
          <p className="text-muted-foreground">
            Official recommendation letter and professional certifications
          </p>
        </div>

        <div className="grid gap-6">
          {documents.map((doc, index) => (
            <div
              key={doc.id}
              className={`group relative p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-500 cursor-pointer scroll-animate stagger-${index + 1} ${isVisible ? "visible" : ""}`}
              onClick={() => setSelectedDoc(doc.id)}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <doc.icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {doc.title}
                      </h4>
                      <p className="text-sm text-primary/80">{doc.organization}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {doc.date}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-sm text-muted-foreground mt-3 line-clamp-2">
                    {doc.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {doc.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="text-xs px-2 py-1 rounded-full bg-secondary/50 text-muted-foreground"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedDocument && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in-up"
            onClick={handleCloseModal}
          >
            <div
              className={`relative w-full ${showPdfViewer ? "max-w-4xl h-[90vh]" : "max-w-2xl max-h-[80vh]"} overflow-hidden rounded-2xl bg-card border border-border shadow-2xl animate-scale-in flex flex-col`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <selectedDocument.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground">
                      {selectedDocument.title}
                    </h3>
                    <p className="text-sm text-primary">
                      {selectedDocument.organization}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCloseModal}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {showPdfViewer ? (
                <div className="flex-1 overflow-hidden">
                  <iframe
                    src={selectedDocument.pdfUrl}
                    className="w-full h-full border-0"
                    title={`${selectedDocument.title} PDF`}
                  />
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto p-6">
                  <div className="prose prose-sm dark:prose-invert max-w-none">
                    <pre className="whitespace-pre-wrap font-sans text-sm text-foreground/90 bg-secondary/30 p-4 rounded-lg leading-relaxed">
                      {selectedDocument.content}
                    </pre>
                  </div>
                </div>
              )}

              {/* PDF Actions */}
              <div className="flex flex-wrap gap-3 p-4 border-t border-border shrink-0 bg-card">
                <Button
                  onClick={() => setShowPdfViewer(!showPdfViewer)}
                  variant={showPdfViewer ? "secondary" : "default"}
                  className="gap-2"
                >
                  {showPdfViewer ? (
                    <>
                      <FileText className="w-4 h-4" />
                      Show Text
                    </>
                  ) : (
                    <>
                      <FileUp className="w-4 h-4" />
                      View PDF Document
                    </>
                  )}
                </Button>
                <Link
                  href={selectedDocument.pdfUrl}
                  target="_blank"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors font-medium text-sm"
                >
                  <Eye className="w-4 h-4" />
                  Open in New Tab
                </Link>
                <Link
                  href={selectedDocument.pdfUrl}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-secondary/50 transition-colors font-medium text-sm"
                >
                  <Download className="w-4 h-4" />
                  Download
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
