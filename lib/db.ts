import mysql, { type Pool } from "mysql2/promise";

declare global {
  var __portfolioDbPool: Pool | undefined;
}

export function getDbPool(): Pool | null {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return null;
  }

  if (!global.__portfolioDbPool) {
    global.__portfolioDbPool = mysql.createPool({
      uri: databaseUrl,
      waitForConnections: true,
      connectionLimit: 5,
      connectTimeout: 3000,
    });
  }

  return global.__portfolioDbPool;
}
