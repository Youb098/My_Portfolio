import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost" | "outline";
    size?: "sm" | "md" | "lg";
    href?: string;
    children: React.ReactNode;
}

export function Button({
    variant = "primary",
    size = "md",
    href,
    children,
    className,
    ...props
}: ButtonProps) {
    const baseStyles =
        "inline-flex items-center justify-center font-medium transition-all duration-200 ease-out rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

    const sizeStyles = {
        sm: "px-4 py-2 text-sm gap-1.5",
        md: "px-6 py-3 text-sm gap-2",
        lg: "px-8 py-3.5 text-base gap-2",
    };

    const variantStyles = {
        primary: "",
        secondary: "",
        ghost: "",
        outline: "",
    };

    const getInlineStyles = (): React.CSSProperties => {
        switch (variant) {
            case "primary":
                return {
                    backgroundColor: "var(--accent)",
                    color: "var(--text-inverse)",
                    fontFamily: "var(--font-body)",
                };
            case "secondary":
                return {
                    backgroundColor: "var(--bg-primary)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--border)",
                    fontFamily: "var(--font-body)",
                };
            case "ghost":
                return {
                    backgroundColor: "transparent",
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-body)",
                };
            case "outline":
                return {
                    backgroundColor: "transparent",
                    color: "var(--accent)",
                    border: "1px solid var(--accent)",
                    fontFamily: "var(--font-body)",
                };
        }
    };

    const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
        const el = e.currentTarget;
        switch (variant) {
            case "primary":
                el.style.backgroundColor = "var(--accent-hover)";
                el.style.transform = "translateY(-1px)";
                break;
            case "secondary":
                el.style.backgroundColor = "var(--bg-subtle)";
                break;
            case "ghost":
                el.style.color = "var(--accent)";
                break;
            case "outline":
                el.style.backgroundColor = "var(--accent-soft)";
                break;
        }
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
        const el = e.currentTarget;
        const styles = getInlineStyles();
        el.style.backgroundColor = styles.backgroundColor || "";
        el.style.color = styles.color || "";
        el.style.transform = "translateY(0)";
    };

    if (href) {
        return (
            <a
                href={href}
                className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
                style={getInlineStyles()}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
            style={getInlineStyles()}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            {...props}
        >
            {children}
        </button>
    );
}
