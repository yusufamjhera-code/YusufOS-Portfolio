"use client";

import { FC } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useMotion } from "@/components/providers/MotionProvider";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AppWindow } from "@/components/ui/AppWindow";
import { GlassCard } from "@/components/ui/GlassCard";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { Badge } from "@/components/ui/Badge";
import { FileText, ExternalLink, Award, BookOpen, BookMarked, Calendar, CheckCircle } from "lucide-react";
import { research } from "@/content/research/research";

const ReaderScene = dynamic(
  () => import("@/components/three/ReaderScene").then((m) => m.ReaderScene),
  { ssr: false, loading: () => null }
);

export const ResearchLab: FC = () => {
  const { reducedMotion } = useMotion();

  return (
    <section
      id="research-lab"
      className="relative py-12 sm:py-16 lg:py-20"
      aria-labelledby="research-lab-heading"
    >
      <SectionContainer className="overflow-hidden">
        <SectionHeader
          headingId="research-lab-heading"
          label="Research Lab"
          title="Research Publications"
          description="Technical publications and research contributions in computer vision, edge AI, and assistive technology."
          className="relative z-10"
        />

        <div className="relative z-10">
        <AppWindow
          appName="Reader"
          accent="#ce9178"
          tilt="slight"
          menu={["Library", "View", "Go", "Search", "Help"]}
          background={
            !reducedMotion && (
              <ReaderScene className="absolute inset-0 pointer-events-none" />
            )
          }
          sidebar={
            <div className="p-3">
              <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-semibold text-text-muted uppercase tracking-wider">
                <BookMarked className="h-3.5 w-3.5" />
                Library
              </div>
              <div className="mt-1 space-y-0.5">
                <div className="win-sidebar-item win-sidebar-active">
                  <BookMarked className="h-3.5 w-3.5" style={{ color: "#ce9178" }} />
                  PAPERS
                </div>
                {research.map((paper) => (
                  <div key={paper.id} className="win-sidebar-item pl-7">
                    <FileText className="h-3.5 w-3.5" style={{ color: "#569cd6" }} />
                    {paper.id}.pdf
                  </div>
                ))}
                <div className="win-sidebar-item">
                  <Calendar className="h-3.5 w-3.5" style={{ color: "#dcdcaa" }} />
                  timeline.md
                </div>
              </div>
            </div>
          }
          statusbar={
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle className="h-3 w-3" />
              {research.length} publications · peer-reviewed
            </span>
          }
          className="shadow-2xl app-window-glass backdrop-blur-lg backdrop-saturate-150"
        >
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: reducedMotion ? 0 : 0.4, delay: 0.1 }}
            className="space-y-6 p-6"
          >
            {research.map((paper, index) => (
            <TerminalWindow
              key={paper.id}
              title={`~/research/${paper.id}.md`}
              className="shadow-lg backdrop-blur-sm backdrop-saturate-150"
              bodyClassName="p-0"
            >
              <GlassCard
                elevation={2}
                className="group relative overflow-hidden rounded-none border-0 bg-transparent backdrop-blur-none"
              >
                <motion.div
                  initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: reducedMotion ? 0 : 0.5, delay: index * 0.1, ease: "easeOut" }}
                  className="p-6 lg:p-8 space-y-5"
                >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="default" className="text-sm">
                        {paper.status}
                      </Badge>
                      {paper.venue && (
                        <Badge variant="secondary" className="text-sm">
                          {paper.venue}
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-xl lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                      {paper.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {paper.authors.join(", ")} • {paper.publicationDate}
                    </p>
                  </div>
                  <Badge variant="outline" className="flex-shrink-0">
                    <BookOpen className="h-3 w-3 mr-1" />
                    Research
                  </Badge>
                </div>

                {/* Abstract */}
                <div className="space-y-3 pt-3 border-t border-border/50">
                  <h4 className="text-sm font-semibold text-foreground">Abstract</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-4">
                    {paper.abstract}
                  </p>
                </div>

                {/* Keywords */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/50">
                  <span className="text-xs text-muted-foreground font-medium">Keywords:</span>
                  {paper.keywords.map((keyword) => (
                    <Badge key={keyword} variant="outline" className="text-xs px-2 py-0.5">
                      {keyword}
                    </Badge>
                  ))}
                </div>

                {/* Resources */}
                <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border/50">
                  {paper.resources.map((resource) => (
                    <a
                      key={resource.type}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {resource.type === "PDF" && <FileText className="h-3 w-3" />}
                      {resource.type === "IEEE Xplore" && <ExternalLink className="h-3 w-3" />}
                      {resource.label}
                    </a>
                  ))}
                  {paper.isbn && (
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <BookOpen className="h-3 w-3" />
                      ISBN: {paper.isbn}
                    </span>
                  )}
                </div>
              </motion.div>
              </GlassCard>
            </TerminalWindow>
          ))}
        </motion.div>

        {/* Empty State / Future */}
        {research.length === 0 && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: 0.2 }}
            className="text-center py-12"
          >
            <GlassCard className="max-w-md mx-auto p-8">
              <Award className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-lg font-semibold mb-2">Research Publications Coming Soon</h3>
              <p className="text-muted-foreground text-sm">
                Research papers and technical publications will be added as they are published.
              </p>
            </GlassCard>
          </motion.div>
        )}
          </AppWindow>
        </div>
      </SectionContainer>
    </section>
  );
};