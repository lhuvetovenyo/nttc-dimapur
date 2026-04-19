import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AboutContent,
  ContactInfo,
  ContactSubmission,
  Event,
  GalleryImage,
  HeroContent,
  LandingPageContent,
  News,
  Program,
  Staff,
} from "../backend.d";

export function useLandingPage() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LandingPageContent>({
    queryKey: ["landingPage"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getLandingPageContent();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePublishedNews() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<News[]>({
    queryKey: ["publishedNews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPublishedNews();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePublishedEvents() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Event[]>({
    queryKey: ["publishedEvents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPublishedEvents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllPrograms() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Program[]>({
    queryKey: ["programs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPrograms();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllStaff() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Staff[]>({
    queryKey: ["staff"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllStaff();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllGalleryImages() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<GalleryImage[]>({
    queryKey: ["gallery"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGalleryImages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// Admin queries
export function useAllNews() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<News[]>({
    queryKey: ["allNews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllNews();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllEvents() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Event[]>({
    queryKey: ["allEvents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllEvents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllContactSubmissions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ContactSubmission[]>({
    queryKey: ["contactSubmissions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContactSubmissions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminHeroContent() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<HeroContent>({
    queryKey: ["heroContent"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getHeroContent();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminAboutContent() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AboutContent>({
    queryKey: ["aboutContent"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getAboutContent();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminContactInfo() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ContactInfo>({
    queryKey: ["contactInfo"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getContactInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

// Mutations
export function useUpdateHero() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (content: HeroContent) => actor!.updateHeroContent(content),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["heroContent"] }),
  });
}

export function useUpdateAbout() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (content: AboutContent) => actor!.updateAboutContent(content),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["aboutContent"] }),
  });
}

export function useUpdateContactInfo() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (content: ContactInfo) => actor!.updateContactInfo(content),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contactInfo"] }),
  });
}

export function useCreateProgram() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (p: Program) => actor!.createProgram(p),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["programs"] }),
  });
}

export function useUpdateProgram() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Program }) =>
      actor!.updateProgram(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["programs"] }),
  });
}

export function useDeleteProgram() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => actor!.deleteProgram(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["programs"] }),
  });
}

export function useCreateNews() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (n: News) => actor!.createNews(n),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["allNews", "publishedNews"] }),
  });
}

export function useUpdateNews() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: News }) =>
      actor!.updateNews(id, data),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["allNews", "publishedNews"] }),
  });
}

export function useDeleteNews() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => actor!.deleteNews(id),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["allNews", "publishedNews"] }),
  });
}

export function useCreateEvent() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (e: Event) => actor!.createEvent(e),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["allEvents", "publishedEvents"] }),
  });
}

export function useUpdateEvent() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Event }) =>
      actor!.updateEvent(id, data),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["allEvents", "publishedEvents"] }),
  });
}

export function useDeleteEvent() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => actor!.deleteEvent(id),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["allEvents", "publishedEvents"] }),
  });
}

export function useCreateStaff() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (s: Staff) => actor!.createStaff(s),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staff"] }),
  });
}

export function useUpdateStaff() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Staff }) =>
      actor!.updateStaff(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staff"] }),
  });
}

export function useDeleteStaff() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => actor!.deleteStaff(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staff"] }),
  });
}

export function useCreateGalleryImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (img: GalleryImage) => actor!.createGalleryImage(img),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["gallery"] }),
  });
}

export function useUpdateGalleryImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: GalleryImage }) =>
      actor!.updateGalleryImage(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["gallery"] }),
  });
}

export function useDeleteGalleryImage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => actor!.deleteGalleryImage(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["gallery"] }),
  });
}

export function useMarkContactRead() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => actor!.markContactAsRead(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contactSubmissions"] }),
  });
}

export function useDeleteContactSubmission() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => actor!.deleteContactSubmission(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contactSubmissions"] }),
  });
}

export function useSubmitContact() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: ({
      name,
      email,
      message,
    }: { name: string; email: string; message: string }) =>
      actor!.submitContact(name, email, message),
  });
}

export function useSiteTheme() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string>({
    queryKey: ["siteTheme"],
    queryFn: async () => {
      if (!actor) return "default";
      return (actor as any).getSiteTheme();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateSiteTheme() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (theme: string) => (actor as any).updateSiteTheme(theme),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["siteTheme"] }),
  });
}
