import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Photos API
  app.get(api.photos.list.path, async (req, res) => {
    const photos = await storage.getPhotos();
    res.json(photos);
  });

  app.get(api.photos.get.path, async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(404).json({ message: "Invalid ID" });
    
    const photo = await storage.getPhoto(id);
    if (!photo) {
      return res.status(404).json({ message: "Photo not found" });
    }
    res.json(photo);
  });

  app.post(api.photos.create.path, async (req, res) => {
    try {
      const input = api.photos.create.input.parse(req.body);
      const photo = await storage.createPhoto(input);
      res.status(201).json(photo);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Messages API
  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed Data (if empty)
  const existingPhotos = await storage.getPhotos();
  if (existingPhotos.length === 0) {
    const seedPhotos = [
      {
        url: "/images/surf_1.jpg",
        title: "Morning Glass",
        description: "Perfect morning conditions at Uluwatu.",
        location: "Uluwatu, Bali",
        category: "Surf"
      },
      {
        url: "/images/surf_2.jpg",
        title: "The Barrel",
        description: "Deep inside the green room.",
        location: "Mentawai Islands",
        category: "Action"
      },
      {
        url: "/images/surf_3.jpg",
        title: "Sunset Session",
        description: "Golden hour waves rolling in.",
        location: "Canggu, Bali",
        category: "Lifestyle"
      },
      {
        url: "/images/surf_4.jpg",
        title: "Lineup",
        description: "Waiting for the perfect set.",
        location: "Lombok",
        category: "Landscape"
      },
      {
        url: "/images/surf_5.jpg",
        title: "Aerial View",
        description: "Drone shot of the reef break.",
        location: "Sumbawa",
        category: "Aerial"
      },
      {
        url: "/images/surf_6.jpg",
        title: "Tropical Paradise",
        description: "Palm trees and perfect peelers.",
        location: "Nias",
        category: "Travel"
      }
    ];

    for (const photo of seedPhotos) {
      await storage.createPhoto(photo);
    }
  }

  return httpServer;
}
