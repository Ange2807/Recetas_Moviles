import 'dotenv/config';
import { MongoClient } from 'mongodb';
import { getCollections, ensureCollections } from './models/index.js';

const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  throw new Error('MONGO_URI environment variable is required to connect to MongoDB Atlas.');
}

const client = new MongoClient(mongoUri);
await client.connect();

const db = client.db();
await ensureCollections(db);
const { users, recipes, groups } = getCollections(db);

console.log('Connected to MongoDB Atlas and ensured collections.');

export { users, recipes, groups };
