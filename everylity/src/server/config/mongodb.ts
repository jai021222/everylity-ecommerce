import { Db, MongoClient } from 'mongodb';

const uri: string = process.env.MONGODB_URI || '';
const dbName: string = process.env.DATABASE_NAME || '';

const client: MongoClient = new MongoClient(uri);

let db: Db;

function connect(): Db {
  db = client.db(dbName);
  return db;
}

export function getDB(): Db {
  if (!db) {
    return connect();
  } else {
    return db;
  }
}
