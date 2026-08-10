"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import { useMotion } from "@/components/providers/MotionProvider";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AppWindow } from "@/components/ui/AppWindow";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { GraduationCap, Award, BookOpen, Calendar, MapPin, CheckCircle, FolderOpen, Library } from "lucide-react";
import { education } from "@/content/education/education";
import { certifications } from "@/content/certifications/certifications";

export const KnowledgeBase: FC = () => {
  const { reducedMotion } = useMotion();

  return (
    <section
      id="knowledge-base"
      className="relative py-12 sm:py-16 lg:py-20"
      aria-labelledby="knowledge-base-heading"
    >
      <SectionContainer>
        <SectionHeader
          headingId="knowledge-base-heading"
          label="Knowledge Base"
          title="Education & Certifications"
          description="Academic background, certifications, and continuous learning journey."
        />

        <AppWindow
          appName="Library"
          accent="#dcdcaa"
          tilt="right"
          menu={["File", "Edit", "View", "Go", "Window", "Help"]}
          sidebar={
            <div className="p-3">
              <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-semibold text-text-muted uppercase tracking-wider">
                <Library className="h-3.5 w-3.5" />
                Knowledge Base
              </div>
              <div className="mt-1 space-y-0.5">
                <div className="win-sidebar-item win-sidebar-active">
                  <FolderOpen className="h-3.5 w-3.5" style={{ color: "#dcdcaa" }} />
                  education/
                </div>
                <div className="win-sidebar-item pl-7">
                  <GraduationCap className="h-3.5 w-3.5" style={{ color: "#569cd6" }} />
                  degrees
                </div>
                <div className="win-sidebar-item">
                  <FolderOpen className="h-3.5 w-3.5" style={{ color: "#dcdcaa" }} />
                  certifications/
                </div>
                <div className="win-sidebar-item pl-7">
                  <Award className="h-3.5 w-3.5" style={{ color: "#ce9178" }} />
                  badges
                </div>
              </div>
            </div>
          }
          statusbar={
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle className="h-3 w-3" />
              {education.length} degrees · {certifications.length} certifications
            </span>
          }
          className="shadow-2xl"
        >
          <div className="p-6 sm:p-8">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: reducedMotion ? 0 : 0.4, delay: 0.1 }}
          className="space-y-8"
        >
          {/* Education Section */}
          <div>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              Education
            </h3>
            <div className="grid gap-6 md:grid-cols-2">
              {education.map((edu, index) => (
                <GlassCard
                  key={edu.id}
                  elevation={2}
                  className="group relative overflow-hidden"
                >
                  <motion.div
                    initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: reducedMotion ? 0 : 0.5, delay: index * 0.1, ease: "easeOut" }}
                    className="p-6 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <GraduationCap className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium text-primary">{edu.degree}</span>
                        </div>
                        <h4 className="text-lg font-bold text-foreground mb-1">{edu.institution}</h4>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {edu.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {edu.location}
                          </span>
                        </div>
                      </div>
                      {edu.cgpa && (
                        <Badge variant="default" className="flex-shrink-0 text-sm font-medium">
                          CGPA: {edu.cgpa}
                        </Badge>
                      )}
                    </div>

                    {/* Coursework */}
                    <div className="space-y-2 pt-3 border-t border-border/50">
                      <h5 className="text-sm font-semibold text-foreground flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" />
                        Relevant Coursework
                      </h5>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.coursework.map((course) => (
                          <Badge key={course} variant="outline" className="text-xs px-2 py-0.5">
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="space-y-2 pt-3 border-t border-border/50">
                      <h5 className="text-sm font-semibold text-foreground flex items-center gap-1">
                        <Award className="h-3.5 w-3.5" />
                        Achievements
                      </h5>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        {edu.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-primary/60 mt-0.5 flex-shrink-0" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Related Projects */}
                    {edu.relatedProjects.length > 0 && (
                      <div className="pt-3 border-t border-border/50">
                        <h5 className="text-sm font-semibold text-foreground mb-2">Related Projects</h5>
                        <div className="flex flex-wrap gap-1.5">
                          {edu.relatedProjects.map((project) => (
                            <Badge key={project} variant="secondary" className="text-xs px-2 py-0.5">
                              {project}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              Certifications
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {certifications.map((cert, index) => (
                <GlassCard
                  key={cert.id}
                  elevation={2}
                  className="group"
                >
                  <motion.div
                    initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: reducedMotion ? 0 : 0.5, delay: index * 0.1, ease: "easeOut" }}
                    className="p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-1">{cert.name}</h4>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                        {cert.date && (
                          <Badge variant="outline" className="mt-1 text-xs">
                            {cert.date}
                          </Badge>
                        )}
                      </div>
                      <Award className="h-8 w-8 text-primary/50 group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs px-2 py-0.5">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
          </motion.div>
          </div>
          </AppWindow>
      </SectionContainer>
    </section>
  );
};