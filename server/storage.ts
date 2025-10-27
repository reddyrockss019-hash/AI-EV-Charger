import {
  type User,
  type InsertUser,
  type Wallet,
  type InsertWallet,
  type Transaction,
  type InsertTransaction,
  type Vehicle,
  type InsertVehicle,
  type HealthMetric,
  type InsertHealthMetric,
  type DrivingBehavior,
  type InsertDrivingBehavior,
  type PricingRule,
  type InsertPricingRule,
  type DemandForecast,
  type InsertDemandForecast,
  type ChargerHealth,
  type InsertChargerHealth,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Wallet methods
  getWallet(id: string): Promise<Wallet | undefined>;
  getWalletByUserId(userId: string): Promise<Wallet | undefined>;
  createWallet(wallet: InsertWallet): Promise<Wallet>;
  updateWalletBalance(id: string, balance: string, rewardPoints: number): Promise<Wallet | undefined>;
  
  // Transaction methods
  getTransactionsByWalletId(walletId: string): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  
  // Vehicle methods
  getVehicle(id: string): Promise<Vehicle | undefined>;
  getVehiclesByUserId(userId: string): Promise<Vehicle[]>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  updateVehicleHealth(id: string, currentBatteryHealth: string, totalMileage: number): Promise<Vehicle | undefined>;
  
  // Health Metrics methods
  getHealthMetricsByVehicleId(vehicleId: string): Promise<HealthMetric[]>;
  createHealthMetric(metric: InsertHealthMetric): Promise<HealthMetric>;
  
  // Driving Behavior methods
  getDrivingBehaviorByVehicleId(vehicleId: string): Promise<DrivingBehavior[]>;
  createDrivingBehavior(behavior: InsertDrivingBehavior): Promise<DrivingBehavior>;
  
  // Pricing Rules methods
  getPricingRulesByStationId(stationId: string): Promise<PricingRule[]>;
  getLatestPricingRuleByStationId(stationId: string): Promise<PricingRule | undefined>;
  createPricingRule(rule: InsertPricingRule): Promise<PricingRule>;
  
  // Demand Forecast methods
  getDemandForecasts(): Promise<DemandForecast[]>;
  getDemandForecastsByLocation(locationId: string): Promise<DemandForecast[]>;
  createDemandForecast(forecast: InsertDemandForecast): Promise<DemandForecast>;
  
  // Charger Health methods
  getChargerHealthByStationId(stationId: string): Promise<ChargerHealth[]>;
  getAllChargerHealth(): Promise<ChargerHealth[]>;
  createChargerHealth(health: InsertChargerHealth): Promise<ChargerHealth>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private wallets: Map<string, Wallet>;
  private transactions: Map<string, Transaction>;
  private vehicles: Map<string, Vehicle>;
  private healthMetrics: Map<string, HealthMetric>;
  private drivingBehaviors: Map<string, DrivingBehavior>;
  private pricingRules: Map<string, PricingRule>;
  private demandForecasts: Map<string, DemandForecast>;
  private chargerHealthRecords: Map<string, ChargerHealth>;

  constructor() {
    this.users = new Map();
    this.wallets = new Map();
    this.transactions = new Map();
    this.vehicles = new Map();
    this.healthMetrics = new Map();
    this.drivingBehaviors = new Map();
    this.pricingRules = new Map();
    this.demandForecasts = new Map();
    this.chargerHealthRecords = new Map();
    this.initializeMockData();
  }

  private initializeMockData() {
    // Initialize mock wallet and transactions for demo
    const mockWallet: Wallet = {
      id: "wallet-1",
      userId: "user-1",
      balance: "2450.00",
      rewardPoints: 1250,
      tier: "silver",
    };
    this.wallets.set(mockWallet.id, mockWallet);

    // Initialize mock vehicle
    const mockVehicle: Vehicle = {
      id: "vehicle-1",
      userId: "user-1",
      vehicleType: "4-Wheeler",
      make: "Tata",
      model: "Nexon EV",
      year: 2023,
      batteryCapacity: "40.50",
      currentBatteryHealth: "94.50",
      totalMileage: 12450,
    };
    this.vehicles.set(mockVehicle.id, mockVehicle);
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Wallet methods
  async getWallet(id: string): Promise<Wallet | undefined> {
    return this.wallets.get(id);
  }

  async getWalletByUserId(userId: string): Promise<Wallet | undefined> {
    return Array.from(this.wallets.values()).find((w) => w.userId === userId);
  }

  async createWallet(insertWallet: InsertWallet): Promise<Wallet> {
    const id = randomUUID();
    const wallet: Wallet = {
      id,
      userId: insertWallet.userId,
      balance: insertWallet.balance || "0",
      rewardPoints: insertWallet.rewardPoints || 0,
      tier: insertWallet.tier || "bronze",
    };
    this.wallets.set(id, wallet);
    return wallet;
  }

  async updateWalletBalance(
    id: string,
    balance: string,
    rewardPoints: number,
  ): Promise<Wallet | undefined> {
    const wallet = this.wallets.get(id);
    if (!wallet) return undefined;
    
    const updated: Wallet = { ...wallet, balance, rewardPoints };
    this.wallets.set(id, updated);
    return updated;
  }

  // Transaction methods
  async getTransactionsByWalletId(walletId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter((t) => t.walletId === walletId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = {
      id,
      walletId: insertTransaction.walletId,
      amount: insertTransaction.amount,
      type: insertTransaction.type,
      category: insertTransaction.category,
      networkProvider: insertTransaction.networkProvider || null,
      stationId: insertTransaction.stationId || null,
      merchantName: insertTransaction.merchantName || null,
      description: insertTransaction.description || null,
      rewardPointsEarned: insertTransaction.rewardPointsEarned || null,
      timestamp: new Date(),
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  // Vehicle methods
  async getVehicle(id: string): Promise<Vehicle | undefined> {
    return this.vehicles.get(id);
  }

  async getVehiclesByUserId(userId: string): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values()).filter((v) => v.userId === userId);
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const id = randomUUID();
    const vehicle: Vehicle = {
      id,
      userId: insertVehicle.userId,
      vehicleType: insertVehicle.vehicleType,
      make: insertVehicle.make,
      model: insertVehicle.model,
      year: insertVehicle.year,
      batteryCapacity: insertVehicle.batteryCapacity,
      currentBatteryHealth: insertVehicle.currentBatteryHealth || "100",
      totalMileage: insertVehicle.totalMileage || 0,
    };
    this.vehicles.set(id, vehicle);
    return vehicle;
  }

  async updateVehicleHealth(
    id: string,
    currentBatteryHealth: string,
    totalMileage: number,
  ): Promise<Vehicle | undefined> {
    const vehicle = this.vehicles.get(id);
    if (!vehicle) return undefined;
    
    const updated: Vehicle = { ...vehicle, currentBatteryHealth, totalMileage };
    this.vehicles.set(id, updated);
    return updated;
  }

  // Health Metrics methods
  async getHealthMetricsByVehicleId(vehicleId: string): Promise<HealthMetric[]> {
    return Array.from(this.healthMetrics.values())
      .filter((m) => m.vehicleId === vehicleId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async createHealthMetric(insertMetric: InsertHealthMetric): Promise<HealthMetric> {
    const id = randomUUID();
    const metric: HealthMetric = {
      id,
      vehicleId: insertMetric.vehicleId,
      batteryDegradation: insertMetric.batteryDegradation,
      realWorldRange: insertMetric.realWorldRange,
      chargingEfficiency: insertMetric.chargingEfficiency,
      thermalPerformance: insertMetric.thermalPerformance,
      alertType: insertMetric.alertType || null,
      alertMessage: insertMetric.alertMessage || null,
      timestamp: new Date(),
    };
    this.healthMetrics.set(id, metric);
    return metric;
  }

  // Driving Behavior methods
  async getDrivingBehaviorByVehicleId(vehicleId: string): Promise<DrivingBehavior[]> {
    return Array.from(this.drivingBehaviors.values())
      .filter((b) => b.vehicleId === vehicleId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async createDrivingBehavior(insertBehavior: InsertDrivingBehavior): Promise<DrivingBehavior> {
    const id = randomUUID();
    const behavior: DrivingBehavior = {
      id,
      vehicleId: insertBehavior.vehicleId,
      tripId: insertBehavior.tripId,
      accelerationScore: insertBehavior.accelerationScore,
      brakingScore: insertBehavior.brakingScore,
      routeEfficiency: insertBehavior.routeEfficiency,
      energyConsumption: insertBehavior.energyConsumption,
      distanceTraveled: insertBehavior.distanceTraveled,
      recommendations: insertBehavior.recommendations || null,
      timestamp: new Date(),
    };
    this.drivingBehaviors.set(id, behavior);
    return behavior;
  }

  // Pricing Rules methods
  async getPricingRulesByStationId(stationId: string): Promise<PricingRule[]> {
    return Array.from(this.pricingRules.values())
      .filter((r) => r.stationId === stationId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async getLatestPricingRuleByStationId(stationId: string): Promise<PricingRule | undefined> {
    const rules = await this.getPricingRulesByStationId(stationId);
    return rules[0];
  }

  async createPricingRule(insertRule: InsertPricingRule): Promise<PricingRule> {
    const id = randomUUID();
    const rule: PricingRule = {
      id,
      stationId: insertRule.stationId,
      baseRate: insertRule.baseRate,
      currentRate: insertRule.currentRate,
      gridLoadFactor: insertRule.gridLoadFactor,
      renewableEnergyPercent: insertRule.renewableEnergyPercent,
      demandMultiplier: insertRule.demandMultiplier,
      isPeakHour: insertRule.isPeakHour || false,
      timestamp: new Date(),
    };
    this.pricingRules.set(id, rule);
    return rule;
  }

  // Demand Forecast methods
  async getDemandForecasts(): Promise<DemandForecast[]> {
    return Array.from(this.demandForecasts.values())
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async getDemandForecastsByLocation(locationId: string): Promise<DemandForecast[]> {
    return Array.from(this.demandForecasts.values())
      .filter((f) => f.locationId === locationId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async createDemandForecast(insertForecast: InsertDemandForecast): Promise<DemandForecast> {
    const id = randomUUID();
    const forecast: DemandForecast = {
      id,
      locationId: insertForecast.locationId,
      latitude: insertForecast.latitude,
      longitude: insertForecast.longitude,
      forecastDate: insertForecast.forecastDate,
      predictedDemand: insertForecast.predictedDemand,
      vehicleType: insertForecast.vehicleType || null,
      isChargingDesert: insertForecast.isChargingDesert || false,
      infrastructureScore: insertForecast.infrastructureScore,
      investmentPriority: insertForecast.investmentPriority,
      timestamp: new Date(),
    };
    this.demandForecasts.set(id, forecast);
    return forecast;
  }

  // Charger Health methods
  async getChargerHealthByStationId(stationId: string): Promise<ChargerHealth[]> {
    return Array.from(this.chargerHealthRecords.values())
      .filter((h) => h.stationId === stationId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async getAllChargerHealth(): Promise<ChargerHealth[]> {
    return Array.from(this.chargerHealthRecords.values())
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async createChargerHealth(insertHealth: InsertChargerHealth): Promise<ChargerHealth> {
    const id = randomUUID();
    const health: ChargerHealth = {
      id,
      stationId: insertHealth.stationId,
      chargerId: insertHealth.chargerId,
      connectorType: insertHealth.connectorType,
      healthScore: insertHealth.healthScore,
      predictedFailureDate: insertHealth.predictedFailureDate || null,
      maintenanceStatus: insertHealth.maintenanceStatus || "operational",
      lastMaintenanceDate: insertHealth.lastMaintenanceDate || null,
      issuesDetected: insertHealth.issuesDetected || null,
      timestamp: new Date(),
    };
    this.chargerHealthRecords.set(id, health);
    return health;
  }
}

export const storage = new MemStorage();
