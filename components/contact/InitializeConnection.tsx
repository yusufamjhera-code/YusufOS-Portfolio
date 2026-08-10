"use client";

import { FC, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMotion } from "@/components/providers/MotionProvider";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AppWindow } from "@/components/ui/AppWindow";
import { GlassCard } from "@/components/ui/GlassCard";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Badge } from "@/components/ui/Badge";
import { Mail, GitBranch, MapPin, Send, Loader2, CheckCircle, AlertCircle, Link, MessageSquare, FileText, Code, MessagesSquare } from "lucide-react";
import { siteConfig } from "@/lib/site";

export const InitializeConnection: FC = () => {
  const { reducedMotion } = useMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setStatusMessage("");

    try {
      const endpoint =
        process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ??
        "https://formspree.io/f/xanyjwba";

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: JSON.stringify({
          ...formData,
          _subject: `[YusufOS] ${formData.subject}`,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setStatusMessage("Message sent successfully! I'll get back to you soon.");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Failed to send message");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Failed to send message. Please try again or email directly.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: GitBranch, label: "GitHub", value: "github.com/yusufamjhera-code", href: siteConfig.github },
    { icon: Link, label: "LinkedIn", value: "linkedin.com/in/yusuf-amjherawala", href: siteConfig.linkedin },
    { icon: MapPin, label: "Location", value: siteConfig.location, href: null },
    { icon: MessageSquare, label: "Availability", value: siteConfig.availability, href: null },
  ];

  return (
    <section
      id="contact"
      className="relative py-12 sm:py-16 lg:py-20"
      aria-labelledby="contact-heading"
    >
      <SectionContainer>
        <SectionHeader
          headingId="contact-heading"
          label="Connect"
          title="Initialize Connection"
          description="Let's build something together. Whether you have a project in mind, a question about my work, or just want to say hello — I'd love to hear from you."
        />

        <AppWindow
          appName="Messages"
          accent="#4ec9b0"
          tilt="slight"
          menu={["File", "Edit", "View", "Message", "Window", "Help"]}
          statusbar={
            <span className="inline-flex items-center gap-1.5">
              <MessagesSquare className="h-3 w-3" />
              2 conversations · encrypted
            </span>
          }
          className="shadow-2xl"
        >
          <div className="p-6 lg:p-8">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: reducedMotion ? 0 : 0.4, delay: 0.1 }}
          className="grid gap-8 lg:grid-cols-3"
        >
          {/* Contact Info */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut" }}
            className="lg:col-span-1"
          >
            <TerminalWindow
              title="yusuf@yusufos: ~/contact"
              className="h-full"
              bodyClassName="p-0"
            >
              <GlassCard elevation={2} className="h-full rounded-none border-0 bg-transparent backdrop-blur-none">
                <div className="p-6 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Get In Touch</h3>
                    <p className="text-sm text-muted-foreground">Preferred contact methods</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {contactInfo.map((contact, index) => (
                    <motion.div
                      key={contact.label}
                      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.4, delay: index * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-background/50 hover:bg-background/80 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                        <contact.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{contact.label}</p>
                        {contact.href ? (
                          <a
                            href={contact.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline break-all"
                          >
                            {contact.value}
                          </a>
                        ) : (
                          <p className="text-sm text-muted-foreground">{contact.value}</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Status Badge */}
                <div className="pt-4 border-t border-border/50">
                  <Badge variant="default" className="w-full justify-center">
                    <span className="relative flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                      Available for Opportunities
                    </span>
                  </Badge>
                </div>
              </div>
              </GlassCard>
            </TerminalWindow>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reducedMotion ? 0 : 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-2"
          >
            <TerminalWindow
              title="yusuf@yusufos: ~/contact.php"
              className="h-full"
              bodyClassName="p-0"
            >
              <GlassCard elevation={2} className="h-full rounded-none border-0 bg-transparent backdrop-blur-none">
                <form onSubmit={handleSubmit} className="p-6 lg:p-8 space-y-6">
                <h3 className="text-xl font-semibold mb-2">Send a Message</h3>
                <p className="text-sm text-muted-foreground mb-6">I typically respond within 24-48 hours.</p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    name="name"
                    label="Name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={status === "submitting"}
                  />
                  <Input
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={status === "submitting"}
                  />
                </div>

                <Input
                  name="subject"
                  label="Subject"
                  placeholder="What's this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  disabled={status === "submitting"}
                />

                <Textarea
                  name="message"
                  label="Message"
                  placeholder="Tell me about your project, question, or just say hi..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  disabled={status === "submitting"}
                />

                {/* Status Messages */}
                <AnimatePresence mode="wait">
                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2 p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500"
                    >
                      <CheckCircle className="h-5 w-5 flex-shrink-0" />
                      <span className="text-sm">{statusMessage}</span>
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500"
                    >
                      <AlertCircle className="h-5 w-5 flex-shrink-0" />
                      <span className="text-sm">{statusMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto"
                  isLoading={status === "submitting"}
                  isDisabled={status === "submitting"}
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Send Message
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting, you agree to receive email communication from me.
                </p>
              </form>
              </GlassCard>
            </TerminalWindow>
          </motion.div>
        </motion.div>

        {/* Resume Download */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: 0.2 }}
          className="mt-8"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <GlassCard className="flex-1 p-6 text-center">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="p-3 rounded-xl bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold">Download Resume</h3>
                  <p className="text-sm text-muted-foreground">{siteConfig.resume.updated}</p>
                </div>
              </div>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="w-full"
              >
                <a href={siteConfig.resume.path} download>
                  <FileText className="h-5 w-5 mr-2" />
                  Download Resume
                </a>
              </Button>
            </GlassCard>

            <GlassCard className="flex-1 p-6 text-center">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold">View Source Code</h3>
                  <p className="text-sm text-muted-foreground">This portfolio&apos;s repository</p>
                </div>
              </div>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="w-full"
              >
                <a href={siteConfig.github} target="_blank" rel="noopener noreferrer">
                  <GitBranch className="h-5 w-5 mr-2" />
                  View on GitHub
                </a>
              </Button>
            </GlassCard>
          </div>
        </motion.div>
          </div>
        </AppWindow>
      </SectionContainer>
    </section>
  );
};