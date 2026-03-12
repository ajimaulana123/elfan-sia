import { PrismaClient } from '@prisma/client'

const prismaClientSingleton = () => {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL environment variable is not set')
  }
  
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
    datasources: {
      db: {
        url: process.env.DATABASE_URL,
      },
    },
  }).$extends({
    query: {
      async $allOperations({ operation, model, args, query }) {
        const maxRetries = 3;
        let lastError;
        
        for (let attempt = 0; attempt < maxRetries; attempt++) {
          try {
            return await query(args);
          } catch (error: any) {
            lastError = error;
            
            // Retry on connection errors
            if (
              error.code === 'P1001' || // Can't reach database server
              error.code === 'P1008' || // Operations timed out
              error.code === 'P1017' || // Server has closed the connection
              error.message?.includes('Connection') ||
              error.message?.includes('ECONNRESET') ||
              error.message?.includes('forcibly closed')
            ) {
              console.log(`[Prisma] Connection error on attempt ${attempt + 1}/${maxRetries}, retrying...`);
              
              // Wait before retry with exponential backoff
              await new Promise(resolve => setTimeout(resolve, Math.min(1000 * Math.pow(2, attempt), 5000)));
              continue;
            }
            
            // Don't retry on other errors
            throw error;
          }
        }
        
        throw lastError;
      },
    },
  })
}

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>
} & typeof global

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma
