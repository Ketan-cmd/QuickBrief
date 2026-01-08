const { PrismaClient } = require('@prisma/client');

async function run() {
  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    const uniqueSuffix = Date.now().toString();
    const user = await prisma.user.create({
      data: {
        name: 'Test User',
        email: `test-${uniqueSuffix}@example.com`,
        clerkId: `seed_${uniqueSuffix}`,
        image: 'https://avatars.githubusercontent.com/u/0?v=4',
        // credits and createdAt have defaults
      },
    });
    console.log('Seeded user:', user.id, user.email);
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

run();
