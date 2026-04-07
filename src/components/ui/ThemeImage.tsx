"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface ThemeImageProps {
    lightSrc: string;
    darkSrc: string;
    alt: string;
    className?: string;
    fill?: boolean;
    width?: number;
    height?: number;
    priority?: boolean;
}

export function ThemeImage({
    lightSrc,
    darkSrc,
    alt,
    className,
    fill,
    width,
    height,
    priority
}: ThemeImageProps) {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <Image
                src={lightSrc}
                alt={alt}
                className={className}
                fill={fill}
                width={width}
                height={height}
                priority={priority}
            />
        );
    }

    const src = resolvedTheme === "dark" ? darkSrc : lightSrc;

    return (
        <Image
            key={src}
            src={src}
            alt={alt}
            className={className}
            fill={fill}
            width={width}
            height={height}
            priority={priority}
        />
    );
}
