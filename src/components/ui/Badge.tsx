import { cn } from "@/lib/utils";
import { ProjectTag } from "@/lib/types";

interface BadgeProps {
    children: React.ReactNode;
    variant?: "default" | "accent" | "category";
    className?: string;
}

const categoryColors: Record<ProjectTag, { bg: string; color: string }> = {
    "UX Research": { bg: "#f0e6ff", color: "#6b21a8" },
    "UI Design": { bg: "#e6f4ff", color: "#0369a1" },
    "Mobile": { bg: "#e6fff0", color: "#166534" },
    "Web App": { bg: "#fff0e6", color: "#9a3412" },
    "Design System": { bg: "#f0f0ff", color: "#4338ca" },
    "Prototyping": { bg: "#fff6e6", color: "#92400e" },
    "Logo Design": { bg: "#e6f0ff", color: "#1d4ed8" },
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
    const getStyles = (): React.CSSProperties => {
        switch (variant) {
            case "accent":
                return {
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                };
            case "category": {
                const tag = children as ProjectTag;
                const colors = categoryColors[tag] || {
                    bg: "var(--bg-subtle)",
                    color: "var(--text-secondary)",
                };
                return {
                    backgroundColor: colors.bg,
                    color: colors.color,
                };
            }
            default:
                return {
                    backgroundColor: "var(--bg-subtle)",
                    color: "var(--text-secondary)",
                    border: "1px solid var(--border)",
                };
        }
    };

    return (
        <span
            className={cn(
                "inline-flex items-center text-caption font-medium px-2.5 py-1 rounded-md",
                className
            )}
            style={{
                ...getStyles(),
                fontFamily: "var(--font-body)",
            }}
        >
            {children}
        </span>
    );
}
