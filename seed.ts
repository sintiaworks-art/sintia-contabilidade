import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const u = await prisma.user.upsert({
    where: { email: 'demo@contab.app' },
    update: {},
    create: { email: 'demo@contab.app', name: 'Demo' }
  });
  console.log('seeded user', u.email);
}
main().finally(() => prisma.$disconnect());
