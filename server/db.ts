import "dotenv/config";
import { MongoClient, type Collection, type Db } from "mongodb";

const connectionString = process.env.MONGODB_URI;
if (!connectionString) {
  throw new Error("MONGODB_URI is required to start the API.");
}

const client = new MongoClient(connectionString);
let database: Db | undefined;

export interface QuoteRequest {
  fullName: string;
  phone: string;
  area: string;
  service: string;
  details: string;
  createdAt: Date;
}

export async function initializeDatabase(): Promise<void> {
  await client.connect();
  database = client.db(process.env.MONGODB_DB_NAME || undefined);
  await database.collection<QuoteRequest>("quote_requests").createIndex({ createdAt: -1 });
}

export function quoteRequests(): Collection<QuoteRequest> {
  if (!database) throw new Error("MongoDB is not connected.");
  return database.collection<QuoteRequest>("quote_requests");
}

export async function pingDatabase(): Promise<void> {
  if (!database) throw new Error("MongoDB is not connected.");
  await database.command({ ping: 1 });
}

export async function closeDatabase(): Promise<void> {
  await client.close();
}
