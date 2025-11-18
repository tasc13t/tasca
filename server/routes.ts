import type { Express } from "express";
import { createServer, type Server } from "http";
import path from "path";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // GET /api/media - List all media items
  app.get("/api/media", async (req, res) => {
    try {
      const mediaItems = await storage.getAllMedia();
      res.json(mediaItems);
    } catch (error) {
      console.error("Error fetching media:", error);
      res.status(500).json({ error: "Failed to fetch media" });
    }
  });

  // GET /api/media/:id - Get a specific media item
  app.get("/api/media/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const media = await storage.getMediaById(id);
      
      if (!media) {
        return res.status(404).json({ error: "Media not found" });
      }

      res.json(media);
    } catch (error) {
      console.error("Error fetching media:", error);
      res.status(500).json({ error: "Failed to fetch media" });
    }
  });

  // POST /api/media/:id/view - Increment view counter
  app.post("/api/media/:id/view", async (req, res) => {
    try {
      const { id } = req.params;
      const updatedMedia = await storage.incrementMediaViews(id);
      
      if (!updatedMedia) {
        return res.status(404).json({ error: "Media not found" });
      }

      res.json(updatedMedia);
    } catch (error) {
      console.error("Error incrementing views:", error);
      res.status(500).json({ error: "Failed to increment views" });
    }
  });

  // GET /api/media/:id/download - Download a media file
  app.get("/api/media/:id/download", async (req, res) => {
    try {
      const { id } = req.params;
      const media = await storage.getMediaById(id);
      
      if (!media) {
        return res.status(404).json({ error: "Media not found" });
      }

      // Increment view count on download
      await storage.incrementMediaViews(id);

      // Set appropriate headers for download
      const fileName = media.title.replace(/[^a-z0-9\s]/gi, '_').toLowerCase();
      const fileExtension = media.fileUrl.split('.').pop() || 'txt';
      
      res.setHeader('Content-Disposition', `attachment; filename="${fileName}.${fileExtension}"`);
      res.setHeader('Content-Type', 'application/octet-stream');
      
      // Send the file from the public directory
      const filePath = path.join(process.cwd(), 'client/public', media.fileUrl);
      res.sendFile(filePath);
    } catch (error) {
      console.error("Error downloading media:", error);
      res.status(500).json({ error: "Failed to download media" });
    }
  });

  // GET /api/stats - Get site statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getSiteStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // POST /api/stats/visit - Increment site visit counter
  app.post("/api/stats/visit", async (req, res) => {
    try {
      const updatedStats = await storage.incrementSiteVisits();
      res.json(updatedStats);
    } catch (error) {
      console.error("Error incrementing visits:", error);
      res.status(500).json({ error: "Failed to increment visits" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
