import { cn } from "@/lib/utils";

interface SectionHeaderProps {
    eyebrow?: string;
    heading: string;
    subtext?: string;
    align?: "left" | "center";
    className?: string;
}

export function SectionHeader({
    eyebrow,
    heading,
    subtext,
    align = "left",
    className,
}: SectionHeaderProps) {
    return (
        <div
            className={cn(
                "mb-10 md:mb-14",
                align === "center" && "text-center",
                className
            )}
        >
            {eyebrow && (
                <p
                    className="text-eyebrow mb-3"
                    style={{ color: "var(--accent)", fontFamily: "var(--font-body)" }}
                >
                    {eyebrow}
                </p>
            )}
            <h2
                className="text-h1 font-bold"
                style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--text-primary)",
                }}
            >
                {heading}
            </h2>
            {subtext && (
                <p
                    className="mt-4 text-body-lg max-w-2xl"
                    style={{
                        color: "var(--text-secondary)",
                        fontFamily: "var(--font-body)",
                        ...(align === "center" ? { marginLeft: "auto", marginRight: "auto" } : {}),
                    }}
                >
                    {subtext}
                </p>
            )}
        </div>
    );
}
