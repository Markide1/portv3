export interface JourneyEntry {
    id: number;
    title: string;
    company: string;
    period: string;
    description: string;
    highlights: string[];
    companyUrl?: string;
    icon?: string;
}
