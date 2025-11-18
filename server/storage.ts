import { type Media, type InsertMedia, type SiteStats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllMedia(): Promise<Media[]>;
  getMediaById(id: string): Promise<Media | undefined>;
  incrementMediaViews(id: string): Promise<Media | undefined>;
  getSiteStats(): Promise<SiteStats>;
  incrementSiteVisits(): Promise<SiteStats>;
}

export class MemStorage implements IStorage {
  private media: Map<string, Media>;
  private stats: SiteStats;

  constructor() {
    this.media = new Map();
    this.stats = {
      id: randomUUID(),
      totalVisits: 0,
    };
    this.seedInitialData();
  }

  private seedInitialData() {
    // Create 15 media items using real files from /media folder
    // 14 images (JPEG) and 1 video (MP4)
    const sampleMedia: Omit<Media, "id">[] = [
      {
        title: "Tasca",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (1).jpeg",
        thumbnailUrl: "/media/Imagens (1).jpeg",
        views: 0,
      },
      {
        title: "Tasca - Ela",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (2).jpeg",
        thumbnailUrl: "/media/Imagens (2).jpeg",
        views: 0,
      },
      {
        title: "Sim, são eles.",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (3).jpeg",
        thumbnailUrl: "/media/Imagens (3).jpeg",
        views: 0,
      },
      {
        title: "Pombos",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (4).jpeg",
        thumbnailUrl: "/media/Imagens (4).jpeg",
        views: 0,
      },
      {
        title: "",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (5).jpeg",
        thumbnailUrl: "/media/Imagens (5).jpeg",
        views: 0,
      },
      {
        title: "",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (6).jpeg",
        thumbnailUrl: "/media/Imagens (6).jpeg",
        views: 0,
      },
      {
        title: "",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (7).jpeg",
        thumbnailUrl: "/media/Imagens (7).jpeg",
        views: 0,
      },
      {
        title: "",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (8).jpeg",
        thumbnailUrl: "/media/Imagens (8).jpeg",
        views: 0,
      },
      {
        title: "",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (9).jpeg",
        thumbnailUrl: "/media/Imagens (9).jpeg",
        views: 0,
      },
      {
        title: "",
        description: "",
        type: "image",
        fileUrl: "/media/Imagens (10).jpeg",
        thumbnailUrl: "/media/Imagens (10).jpeg",
        views: 0,
      },
      {
        title: "",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (11).jpeg",
        thumbnailUrl: "/media/Imagens (11).jpeg",
        views: 0,
      },
      {
        title: "",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (12).jpeg",
        thumbnailUrl: "/media/Imagens (12).jpeg",
        views: 0,
      },
      {
        title: "",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (13).jpeg",
        thumbnailUrl: "/media/Imagens (13).jpeg",
        views: 0,
      },
      {
        title: "",
        description: "Imagem",
        type: "image",
        fileUrl: "/media/Imagens (14).jpeg",
        thumbnailUrl: "/media/Imagens (14).jpeg",
        views: 0,
      },
      {
        title: "",
        description: "MP4",
        type: "video",
        fileUrl: "/media/Imagens (1).mp4",
        thumbnailUrl: "/media/Imagens (1).jpeg",
        views: 0,
      },
    ];

    sampleMedia.forEach((mediaItem) => {
      const id = randomUUID();
      this.media.set(id, { ...mediaItem, id });
    });
  }

  async getAllMedia(): Promise<Media[]> {
    return Array.from(this.media.values()).sort((a, b) => 
      a.title.localeCompare(b.title)
    );
  }

  async getMediaById(id: string): Promise<Media | undefined> {
    return this.media.get(id);
  }

  async incrementMediaViews(id: string): Promise<Media | undefined> {
    const media = this.media.get(id);
    if (!media) {
      return undefined;
    }

    const updatedMedia: Media = {
      ...media,
      views: media.views + 1,
    };

    this.media.set(id, updatedMedia);
    return updatedMedia;
  }

  async getSiteStats(): Promise<SiteStats> {
    return this.stats;
  }

  async incrementSiteVisits(): Promise<SiteStats> {
    this.stats = {
      ...this.stats,
      totalVisits: this.stats.totalVisits + 1,
    };
    return this.stats;
  }
}

export const storage = new MemStorage();
