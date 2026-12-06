import { MongoClient } from "mongodb";
const g = globalThis;
const client = g._mongoClient ?? (g._mongoClient = new MongoClient(process.env.MONGODB_URI));
export const db = client.db("booknook");