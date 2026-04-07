"use client";

import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/layout/Section";

export function ContactCTA() {
    return (
        <Section>
            <AnimatedSection>
                <div className="text-center max-w-2xl mx-auto">
                    <h2
                        className="text-h1 font-bold mb-4"
                        style={{
                            fontFamily: "var(--font-heading)",
                            color: "var(--text-primary)",
                        }}
                    >
                        Let&apos;s build something great
                    </h2>
                    <p
                        className="text-body-lg mb-8"
                        style={{
                            color: "var(--text-secondary)",
                            fontFamily: "var(--font-body)",
                        }}
                    >
                        Have a project in mind? I&apos;d love to hear about it. Let&apos;s
                        chat about how we can work together.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button variant="primary" size="lg" href="mailto:ayoubuxui.khechab@gmail.com">
                            Get in touch
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            href="https://www.linkedin.com/in/ayoub-khechab-09ba5b266/"
                        >
                            LinkedIn
                        </Button>
                    </div>
                </div>
            </AnimatedSection>
        </Section>
    );
}
