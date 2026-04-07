export interface Project {
    id: string;
    slug: string;
    title: string;
    tagline: string;
    thumbnail: string;
    heroImage: string;
    tags: ProjectTag[];
    featured: boolean;
    year: string;
    caseStudy?: CaseStudy;
}

export type ProjectTag =
    | "UX Research"
    | "UI Design"
    | "Mobile"
    | "Web App"
    | "Design System"
    | "Prototyping"
    | "Logo Design";

export interface CaseStudy {
    overview: {
        role: string;
        timeline: string;
        platform: string;
        tools: string[];
    };
    problem: {
        headline: string;
        body: string;
        painPoints: string[];
    };
    research: {
        methods: string[];
        insights: string[];
        metrics?: Metric[];
    };
    strategy: {
        summary: string;
        decisions: StrategyDecision[];
    };
    wireframes: ImageAsset[];
    finalUI: ImageAsset[];
    impact: {
        metrics: Metric[];
        qualitative: string[];
    };
}

export interface Metric {
    value: string;
    label: string;
}

export interface StrategyDecision {
    title: string;
    rationale: string;
}

export interface ImageAsset {
    src: string;
    alt: string;
    caption?: string;
    width?: number;
    height?: number;
}
