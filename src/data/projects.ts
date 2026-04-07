import { Project } from "@/lib/types";

export const projects: Project[] = [
    {
        id: "1",
        slug: "cpg-dashboard",
        title: "Supply Chain Operations Dashboard",
        tagline: "Confidential Enterprise Platform, Project Lead & Designer, 2024",
        thumbnail: "/images/projects/cpg-dashboard/hero.png",
        heroImage: "/images/projects/cpg-dashboard/hero.png",
        tags: ["UX Research", "UI Design", "Design System"],
        featured: true,
        year: "2024",
    },
    {
        id: "2",
        slug: "transit-up",
        title: "Transit Up",
        tagline: "Logo Design & Visual Identity for a Transport Booking App",
        thumbnail: "/images/projects/transit-up/hero.png",
        heroImage: "/images/projects/transit-up/hero.png",
        tags: ["Logo Design", "UI Design", "Mobile"],
        featured: true,
        year: "2024",
    },
    {
        id: "3",
        slug: "chrest-agency",
        title: "Chrest Agency",
        tagline: "Corporate Website & Digital Solutions",
        thumbnail: "/images/projects/chrest-agency/hero.png",
        heroImage: "/images/projects/chrest-agency/hero.png",
        tags: ["UI Design", "Web App"],
        featured: true,
        year: "2024",
    },
    {
        id: "4",
        slug: "effyis-bank",
        title: "Effyis Bank",
        tagline: "Banking Application Dashboard",
        thumbnail: "/images/projects/effyis-bank/hero.png",
        heroImage: "/images/projects/effyis-bank/hero.png",
        tags: ["UI Design", "Web App"],
        featured: true,
        year: "2024",
    },
    {
        id: "5",
        slug: "bugsy",
        title: "Bugsy",
        tagline: "NFT Community Platform",
        thumbnail: "/images/projects/nft-profile/hero.png",
        heroImage: "/images/projects/nft-profile/hero.png",
        tags: ["UI Design", "Web App"],
        featured: true,
        year: "2024",
    },
    {
        id: "6",
        slug: "car-loc",
        title: "Car Loc",
        tagline: "Car Rental Service",
        thumbnail: "/images/projects/car-loc/hero.png",
        heroImage: "/images/projects/car-loc/hero.png",
        tags: ["UI Design", "Web App"],
        featured: true,
        year: "2024",
    }
];

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
    return projects.filter((p) => p.featured);
}

export function getAllSlugs(): string[] {
    return projects.map((p) => p.slug);
}

export function getAllProjects(): Project[] {
    return projects;
}
