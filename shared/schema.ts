import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Universal Wallet
export const wallets = pgTable("wallets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  balance: decimal("balance", { precision: 10, scale: 2 }).notNull().default("0"),
  rewardPoints: integer("reward_points").notNull().default(0),
  tier: text("tier").notNull().default("bronze"),
});

export const insertWalletSchema = createInsertSchema(wallets).omit({ id: true });
export type InsertWallet = z.infer<typeof insertWalletSchema>;
export type Wallet = typeof wallets.$inferSelect;

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  walletId: varchar("wallet_id").notNull().references(() => wallets.id),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  type: text("type").notNull(),
  category: text("category").notNull(),
  networkProvider: text("network_provider"),
  stationId: text("station_id"),
  merchantName: text("merchant_name"),
  description: text("description"),
  rewardPointsEarned: integer("reward_points_earned").default(0),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({ id: true, timestamp: true });
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;

// Vehicle Health Analytics
export const vehicles = pgTable("vehicles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  vehicleType: text("vehicle_type").notNull(),
  make: text("make").notNull(),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  batteryCapacity: decimal("battery_capacity", { precision: 6, scale: 2 }).notNull(),
  currentBatteryHealth: decimal("current_battery_health", { precision: 5, scale: 2 }).notNull().default("100"),
  totalMileage: integer("total_mileage").notNull().default(0),
});

export const insertVehicleSchema = createInsertSchema(vehicles).omit({ id: true });
export type InsertVehicle = z.infer<typeof insertVehicleSchema>;
export type Vehicle = typeof vehicles.$inferSelect;

export const healthMetrics = pgTable("health_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  vehicleId: varchar("vehicle_id").notNull().references(() => vehicles.id),
  batteryDegradation: decimal("battery_degradation", { precision: 5, scale: 2 }).notNull(),
  realWorldRange: decimal("real_world_range", { precision: 6, scale: 2 }).notNull(),
  chargingEfficiency: decimal("charging_efficiency", { precision: 5, scale: 2 }).notNull(),
  thermalPerformance: text("thermal_performance").notNull(),
  alertType: text("alert_type"),
  alertMessage: text("alert_message"),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertHealthMetricSchema = createInsertSchema(healthMetrics).omit({ id: true, timestamp: true });
export type InsertHealthMetric = z.infer<typeof insertHealthMetricSchema>;
export type HealthMetric = typeof healthMetrics.$inferSelect;

// Driving Behaviour
export const drivingBehavior = pgTable("driving_behavior", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  vehicleId: varchar("vehicle_id").notNull().references(() => vehicles.id),
  tripId: text("trip_id").notNull(),
  accelerationScore: integer("acceleration_score").notNull(),
  brakingScore: integer("braking_score").notNull(),
  routeEfficiency: integer("route_efficiency").notNull(),
  energyConsumption: decimal("energy_consumption", { precision: 6, scale: 2 }).notNull(),
  distanceTraveled: decimal("distance_traveled", { precision: 8, scale: 2 }).notNull(),
  recommendations: jsonb("recommendations"),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertDrivingBehaviorSchema = createInsertSchema(drivingBehavior).omit({ id: true, timestamp: true });
export type InsertDrivingBehavior = z.infer<typeof insertDrivingBehaviorSchema>;
export type DrivingBehavior = typeof drivingBehavior.$inferSelect;

// Maintenance Forecasting
export const chargerHealth = pgTable("charger_health", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  stationId: text("station_id").notNull(),
  chargerId: text("charger_id").notNull(),
  connectorType: text("connector_type").notNull(),
  healthScore: integer("health_score").notNull(),
  predictedFailureDate: timestamp("predicted_failure_date"),
  maintenanceStatus: text("maintenance_status").notNull().default("operational"),
  lastMaintenanceDate: timestamp("last_maintenance_date"),
  issuesDetected: jsonb("issues_detected"),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertChargerHealthSchema = createInsertSchema(chargerHealth).omit({ id: true, timestamp: true });
export type InsertChargerHealth = z.infer<typeof insertChargerHealthSchema>;
export type ChargerHealth = typeof chargerHealth.$inferSelect;

// Dynamic Pricing
export const pricingRules = pgTable("pricing_rules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  stationId: text("station_id").notNull(),
  baseRate: decimal("base_rate", { precision: 6, scale: 2 }).notNull(),
  currentRate: decimal("current_rate", { precision: 6, scale: 2 }).notNull(),
  gridLoadFactor: decimal("grid_load_factor", { precision: 4, scale: 2 }).notNull(),
  renewableEnergyPercent: decimal("renewable_energy_percent", { precision: 5, scale: 2 }).notNull(),
  demandMultiplier: decimal("demand_multiplier", { precision: 4, scale: 2 }).notNull(),
  isPeakHour: boolean("is_peak_hour").notNull().default(false),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertPricingRuleSchema = createInsertSchema(pricingRules).omit({ id: true, timestamp: true });
export type InsertPricingRule = z.infer<typeof insertPricingRuleSchema>;
export type PricingRule = typeof pricingRules.$inferSelect;

// Demand Prediction
export const demandForecasts = pgTable("demand_forecasts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  locationId: text("location_id").notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 7 }).notNull(),
  longitude: decimal("longitude", { precision: 10, scale: 7 }).notNull(),
  forecastDate: timestamp("forecast_date").notNull(),
  predictedDemand: integer("predicted_demand").notNull(),
  vehicleType: text("vehicle_type"),
  isChargingDesert: boolean("is_charging_desert").notNull().default(false),
  infrastructureScore: integer("infrastructure_score").notNull(),
  investmentPriority: text("investment_priority").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertDemandForecastSchema = createInsertSchema(demandForecasts).omit({ id: true, timestamp: true });
export type InsertDemandForecast = z.infer<typeof insertDemandForecastSchema>;
export type DemandForecast = typeof demandForecasts.$inferSelect;
