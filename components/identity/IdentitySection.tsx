"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import { useMotion } from "@/components/providers/MotionProvider";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AppWindow } from "@/components/ui/AppWindow";
import { Badge } from "@/components/ui/Badge";
import { identityData } from "@/content/identity/identity";

export const IdentitySection: FC = () => {
  const { reducedMotion } = useMotion();

  return (
    <section
      id="identity"
      className="relative py-12 sm:py-16 lg:py-20"
      aria-labelledby="identity-heading"
    >
      <SectionContainer>
        <SectionHeader
          headingId="identity-heading"
          label="Identity"
          description="A brief introduction to who I am and what drives my engineering philosophy."
        />

        <AppWindow
          appName="TextEdit"
          accent="#569cd6"
          tilt="slight"
          menu={["File", "Edit", "Format", "View", "Window", "Help"]}
          tabs={[
            { id: "about", label: "about.md", active: true, icon: <span className="win-tab-dot" aria-hidden="true" /> },
            { id: "values", label: "values.txt" },
          ]}
          statusbar="Identity — yusuf@yusufos"
          className="shadow-2xl"
        >
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12 p-6 sm:p-8 lg:p-10">
            {/* Professional Summary */}
            <motion.div
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reducedMotion ? 0 : 0.5, delay: 0.1, ease: "easeOut" }}
            >
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                <span className="text-[#6a9955] font-mono text-sm mr-2">#</span>
                Professional Summary
              </h3>
              <p className="text-base leading-relaxed text-text-secondary">
                <span className="text-token-mint font-mono text-sm mr-2">{"//"}</span>
                {identityData.summary}
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3 font-mono">
                    <span className="text-token-orange">▸</span> Capabilities
                  </h4>
                  <ul className="space-y-2.5">
                    {identityData.capabilities.map((capability) => (
                      <li key={capability} className="flex items-start gap-3 text-text-secondary">
                        <span className="text-token-mint mt-1 flex-shrink-0 font-mono">▸</span>
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3 font-mono">
                    <span className="text-token-orange">▸</span> Technology Domain
                  </h4>
                  <Badge variant="default" className="text-base px-4 py-2">
                    {identityData.technologyDomain}
                  </Badge>
                </div>
              </div>
            </motion.div>

            {/* Professional Titles & Core Values */}
            <motion.div
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reducedMotion ? 0 : 0.5, delay: 0.2, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="p-6 rounded-xl border border-white/5 bg-[#252526]/60">
                <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4 font-mono">
                  Professional Titles
                </h4>
                <div className="flex flex-wrap gap-2">
                  {identityData.professionalTitles.map((title, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="text-sm px-3 py-1"
                    >
                      {title}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-xl border border-white/5 bg-[#252526]/60">
                <h4 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4 font-mono">
                  Core Values
                </h4>
                <div className="flex flex-wrap gap-2">
                  {identityData.coreValues.map((value, index) => (
                    <Badge key={index} variant="outline" className="text-sm">
                      {value}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </AppWindow>
      </SectionContainer>
    </section>
  );
};
