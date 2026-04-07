import { cn } from "@/lib/utils";

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    tinted?: boolean;
    id?: string;
}

export function Section({ children, className, tinted = false, id }: SectionProps) {
    return (
        <section
            id={id}
            className={cn("py-[4.5rem] md:py-28", className)}
            style={{
                backgroundColor: tinted ? "var(--bg-subtle)" : "transparent",
            }}
        >
            <div className="mx-auto max-w-[82rem] px-5 sm:px-8 lg:px-12">
                {children}
            </div>
        </section>
    );
}
