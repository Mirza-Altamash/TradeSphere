// Core Trading Domain Interfaces

export interface Holding {
  id?: string;
  name: string;
  qty: number;
  avg: number;
  price: number;
  net: string; // e.g. "+0.58%"
  day: string; // e.g. "+2.99%"
  isLoss?: boolean;
}

export interface Position {
  id?: string;
  product: "CNC" | "MIS" | "NRML"; // Cash and Carry, Margin Intraday Squareoff, Normal
  name: string;
  qty: number;
  avg: number;
  price: number;
  net: string;
  day: string;
  isLoss?: boolean;
}

export interface Order {
  id?: string;
  name: string;
  qty: number;
  price: number;
  mode: "BUY" | "SELL";
  status?: "PENDING" | "EXECUTED" | "REJECTED";
  timestamp?: Date;
}

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  funds: {
    available: number;
    used: number;
    total: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: Date;
}
