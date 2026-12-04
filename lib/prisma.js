// lib/prisma.js
import { PrismaClient } from '@prisma/client';
import { PrismaNeon } from '@prisma/adapter-neon';

function createPrisma() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL is not defined');
  return new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });
}

export const prisma = globalThis.prisma ?? createPrisma();

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma;
