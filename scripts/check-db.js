const { PrismaClient } = require('@prisma/client');

async function run() {
  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    const userCount = await prisma.user.count();
    console.log('DB connection OK. User.count =', userCount);
    process.exit(0);
  } catch (err) {
    console.error('DB connection failed:', err.message);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

run();
