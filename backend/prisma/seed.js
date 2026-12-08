// Seeds the FYP office admin, the CS supervisors, and a few demo records.
// Run with: npm run db:seed   (safe to re-run; it upserts)
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const password = process.env.SEED_PASSWORD;

if (!password || password === "change_me") {
  console.error("Set SEED_PASSWORD in backend/.env before seeding.");
  process.exit(1);
}

const SUPERVISORS = [
  ["Qazi Shahab Azam", "Assistant Professor", "Blockchain, Distributed Systems"],
  ["Faiza Javaid", "Lecturer", "Web Engineering"],
  ["Syed Rizwan", "Assistant Professor", "Computer Vision, AI"],
  ["Arsalan Haider", "Lecturer", "Mobile & AR"],
  ["Faraz Abdul Basit", "Lecturer", "IoT, Embedded Systems"],
  ["Azfar Ghani", "Assistant Professor", "Data Science"],
  ["Rukhsar Zaka", "Lecturer", "NLP"],
  ["Sabeeh Ahmed", "Lecturer", "Software Engineering"],
  ["Ahsan Hayat", "Lecturer", "Machine Learning"],
];

const emailFor = (name) => `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@iqra.edu.pk`;

async function main() {
  const passwordHash = await bcrypt.hash(password, 12);

  // FYP office
  await prisma.user.upsert({
    where: { email: "fyp.office@iqra.edu.pk" },
    update: {},
    create: {
      fullName: "Iqra FYP Office",
      email: "fyp.office@iqra.edu.pk",
      passwordHash,
      role: "ADMIN",
      status: "APPROVED",
    },
  });

  // Approved CS supervisors
  for (const [i, [fullName, designation, expertise]] of SUPERVISORS.entries()) {
    await prisma.user.upsert({
      where: { email: emailFor(fullName) },
      update: {},
      create: {
        fullName,
        email: emailFor(fullName),
        passwordHash,
        role: "SUPERVISOR",
        status: "APPROVED",
        supervisorProfile: {
          create: {
            employeeId: `EMP-01${String(i + 1).padStart(2, "0")}`,
            designation,
            expertise,
            reviewedAt: new Date(),
          },
        },
      },
    });
  }

  // A supervisor registration waiting for the FYP office (demo for the approval screen)
  await prisma.user.upsert({
    where: { email: "demo.supervisor@iqra.edu.pk" },
    update: {},
    create: {
      fullName: "Demo Pending Supervisor",
      email: "demo.supervisor@iqra.edu.pk",
      passwordHash,
      role: "SUPERVISOR",
      status: "PENDING",
      supervisorProfile: {
        create: { employeeId: "EMP-0199", designation: "Lecturer", expertise: "Cloud Computing" },
      },
    },
  });

  // Demo student
  await prisma.user.upsert({
    where: { email: "demo.student@iqra.edu.pk" },
    update: {},
    create: {
      fullName: "Demo Student",
      email: "demo.student@iqra.edu.pk",
      passwordHash,
      role: "STUDENT",
      status: "APPROVED",
      studentProfile: { create: { rollNumber: "IU-21-0001", program: "BSCS", semester: 7 } },
    },
  });

  const counts = await prisma.user.groupBy({ by: ["role", "status"], _count: true });
  console.log("Seed complete:");
  for (const c of counts) console.log(`  ${c.role.padEnd(10)} ${c.status.padEnd(8)} ${c._count}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
