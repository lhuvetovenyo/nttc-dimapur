import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LandingPageContent {
    contactInfo: ContactInfo;
    about: AboutContent;
    hero: HeroContent;
}
export interface AboutContent {
    mission: string;
    history: string;
    vision: string;
}
export interface GalleryImage {
    order: bigint;
    imageUrl: string;
    caption: string;
}
export interface Staff {
    bio: string;
    order: bigint;
    name: string;
    role: string;
    photoUrl: string;
    department: string;
}
export interface Event {
    id: string;
    title: string;
    published: boolean;
    description: string;
    timestamp: bigint;
    location: string;
}
export interface HeroContent {
    backgroundImageUrl: string;
    tagline: string;
    ctaButtonText: string;
    headline: string;
}
export interface News {
    id: string;
    title: string;
    content: string;
    published: boolean;
    summary: string;
    imageUrl: string;
    timestamp: bigint;
}
export interface Program {
    title: string;
    order: bigint;
    description: string;
    iconName: string;
}
export interface ContactSubmission {
    id: string;
    name: string;
    read: boolean;
    email: string;
    message: string;
    timestamp: bigint;
}
export type ComponentId = string;
export interface ContactInfo {
    email: string;
    address: string;
    mapEmbedUrl: string;
    phone: string;
}
export interface backendInterface {
    createEvent(event: Event): Promise<ComponentId>;
    createGalleryImage(image: GalleryImage): Promise<ComponentId>;
    createNews(news: News): Promise<ComponentId>;
    createProgram(program: Program): Promise<ComponentId>;
    createStaff(staff: Staff): Promise<ComponentId>;
    deleteContactSubmission(id: ComponentId): Promise<void>;
    deleteEvent(id: ComponentId): Promise<void>;
    deleteGalleryImage(id: ComponentId): Promise<void>;
    deleteNews(id: ComponentId): Promise<void>;
    deleteProgram(id: ComponentId): Promise<void>;
    deleteStaff(id: ComponentId): Promise<void>;
    getAboutContent(): Promise<AboutContent>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllEvents(): Promise<Array<Event>>;
    getAllGalleryImages(): Promise<Array<GalleryImage>>;
    getAllNews(): Promise<Array<News>>;
    getAllPrograms(): Promise<Array<Program>>;
    getAllStaff(): Promise<Array<Staff>>;
    getContactInfo(): Promise<ContactInfo>;
    getHeroContent(): Promise<HeroContent>;
    getLandingPageContent(): Promise<LandingPageContent>;
    getPublishedEvents(): Promise<Array<Event>>;
    getPublishedNews(): Promise<Array<News>>;
    getSiteTheme(): Promise<string>;
    isCallerAdmin(): Promise<boolean>;
    markContactAsRead(id: ComponentId): Promise<void>;
    submitContact(name: string, email: string, message: string): Promise<ComponentId>;
    updateAboutContent(content: AboutContent): Promise<void>;
    updateContactInfo(content: ContactInfo): Promise<void>;
    updateEvent(id: ComponentId, event: Event): Promise<void>;
    updateGalleryImage(id: ComponentId, image: GalleryImage): Promise<void>;
    updateHeroContent(content: HeroContent): Promise<void>;
    updateNews(id: ComponentId, news: News): Promise<void>;
    updateProgram(id: ComponentId, program: Program): Promise<void>;
    updateSiteTheme(theme: string): Promise<void>;
    updateStaff(id: ComponentId, staff: Staff): Promise<void>;
}
