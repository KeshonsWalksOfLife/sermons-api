// Model Attributes for Sermons

export interface Sermon {
    sermonId: number;
    title: string;
    speaker: string;
    scripture: string;
    datePublished: Date;
    durationMinutes: number;
    videoUrl: string;
    description: string;
}