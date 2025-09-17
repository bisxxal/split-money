
import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient();
  
async function main() {
  const samplePhotos = [];
  for (let i = 1; i <= 20; i++) {
    const gender = i % 2 === 0 ? 'women' : 'men';
    samplePhotos.push(`https://randomuser.me/api/portraits/${gender}/${i}.jpg`);
  }

  for (let i = 0; i < 20; i++) {
    const user = await prisma.user.create({
      data: {
        name: `${faker.person.firstName()}_${i}`,
        email: faker.internet.email(),
        image: samplePhotos[i],
      },
    });
    console.log(`Created user with ID: ${user.name}`);
  }

   
  
}

main()
  .then(() => {
    console.log('Seeding complete!');
    return prisma.$disconnect();
  })
  .catch((e) => {
    console.error('Error while seeding:', e);
    return prisma.$disconnect();
  });

