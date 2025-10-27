import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertWalletSchema,
  insertTransactionSchema,
  insertVehicleSchema,
  insertHealthMetricSchema,
  insertDrivingBehaviorSchema,
  insertPricingRuleSchema,
  insertDemandForecastSchema,
  insertChargerHealthSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Wallet endpoints
  app.get("/api/wallets/:userId", async (req, res) => {
    try {
      const wallet = await storage.getWalletByUserId(req.params.userId);
      if (!wallet) {
        return res.status(404).json({ error: "Wallet not found" });
      }
      res.json(wallet);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch wallet" });
    }
  });

  app.get("/api/wallets/:walletId/transactions", async (req, res) => {
    try {
      const transactions = await storage.getTransactionsByWalletId(req.params.walletId);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  app.post("/api/wallets", async (req, res) => {
    try {
      const parsed = insertWalletSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const wallet = await storage.createWallet(parsed.data);
      res.status(201).json(wallet);
    } catch (error) {
      res.status(500).json({ error: "Failed to create wallet" });
    }
  });

  app.post("/api/transactions", async (req, res) => {
    try {
      const parsed = insertTransactionSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const transaction = await storage.createTransaction(parsed.data);
      res.status(201).json(transaction);
    } catch (error) {
      res.status(500).json({ error: "Failed to create transaction" });
    }
  });

  // Vehicle endpoints
  app.get("/api/vehicles/:userId", async (req, res) => {
    try {
      const vehicles = await storage.getVehiclesByUserId(req.params.userId);
      res.json(vehicles);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch vehicles" });
    }
  });

  app.get("/api/vehicles/:vehicleId/health", async (req, res) => {
    try {
      const metrics = await storage.getHealthMetricsByVehicleId(req.params.vehicleId);
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch health metrics" });
    }
  });

  app.post("/api/vehicles", async (req, res) => {
    try {
      const parsed = insertVehicleSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const vehicle = await storage.createVehicle(parsed.data);
      res.status(201).json(vehicle);
    } catch (error) {
      res.status(500).json({ error: "Failed to create vehicle" });
    }
  });

  app.post("/api/health-metrics", async (req, res) => {
    try {
      const parsed = insertHealthMetricSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const metric = await storage.createHealthMetric(parsed.data);
      res.status(201).json(metric);
    } catch (error) {
      res.status(500).json({ error: "Failed to create health metric" });
    }
  });

  // Driving Behavior endpoints
  app.get("/api/vehicles/:vehicleId/driving-behavior", async (req, res) => {
    try {
      const behaviors = await storage.getDrivingBehaviorByVehicleId(req.params.vehicleId);
      res.json(behaviors);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch driving behavior" });
    }
  });

  app.post("/api/driving-behavior", async (req, res) => {
    try {
      const parsed = insertDrivingBehaviorSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const behavior = await storage.createDrivingBehavior(parsed.data);
      res.status(201).json(behavior);
    } catch (error) {
      res.status(500).json({ error: "Failed to create driving behavior" });
    }
  });

  // Pricing endpoints
  app.get("/api/pricing/:stationId", async (req, res) => {
    try {
      const pricing = await storage.getLatestPricingRuleByStationId(req.params.stationId);
      res.json(pricing || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pricing" });
    }
  });

  app.post("/api/pricing", async (req, res) => {
    try {
      const parsed = insertPricingRuleSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const pricing = await storage.createPricingRule(parsed.data);
      res.status(201).json(pricing);
    } catch (error) {
      res.status(500).json({ error: "Failed to create pricing rule" });
    }
  });

  // Demand Forecast endpoints
  app.get("/api/demand-forecasts", async (req, res) => {
    try {
      const forecasts = await storage.getDemandForecasts();
      res.json(forecasts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch demand forecasts" });
    }
  });

  app.get("/api/demand-forecasts/:locationId", async (req, res) => {
    try {
      const forecasts = await storage.getDemandForecastsByLocation(req.params.locationId);
      res.json(forecasts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch location forecasts" });
    }
  });

  app.post("/api/demand-forecasts", async (req, res) => {
    try {
      const parsed = insertDemandForecastSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const forecast = await storage.createDemandForecast(parsed.data);
      res.status(201).json(forecast);
    } catch (error) {
      res.status(500).json({ error: "Failed to create demand forecast" });
    }
  });

  // Charger Health endpoints
  app.get("/api/charger-health", async (req, res) => {
    try {
      const health = await storage.getAllChargerHealth();
      res.json(health);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch charger health" });
    }
  });

  app.get("/api/charger-health/:stationId", async (req, res) => {
    try {
      const health = await storage.getChargerHealthByStationId(req.params.stationId);
      res.json(health);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch station charger health" });
    }
  });

  app.post("/api/charger-health", async (req, res) => {
    try {
      const parsed = insertChargerHealthSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error });
      }
      const health = await storage.createChargerHealth(parsed.data);
      res.status(201).json(health);
    } catch (error) {
      res.status(500).json({ error: "Failed to create charger health record" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
