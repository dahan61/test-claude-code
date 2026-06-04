import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  await prisma.task.deleteMany();
  await prisma.project.deleteMany();

  const webApp = await prisma.project.create({
    data: {
      name: "Web App Redesign",
      description: "Redesign the company web application with modern UI components",
    },
  });

  const mobileApp = await prisma.project.create({
    data: {
      name: "Mobile App v2",
      description: "Build version 2 of the mobile application with offline support",
    },
  });

  const tasksForWebApp = [
    { title: "Design landing page mockup", priority: "high", status: "done", assignee: "Alice", dueDate: new Date("2026-05-15") },
    { title: "Implement authentication flow", priority: "high", status: "in-progress", assignee: "Bob", dueDate: new Date("2026-06-01") },
    { title: "Set up CI/CD pipeline", priority: "medium", status: "todo", assignee: "Charlie", dueDate: new Date("2026-06-15") },
    { title: "Write unit tests for components", priority: "medium", status: "todo", assignee: "Alice", dueDate: new Date("2026-06-20") },
    { title: "Performance audit and optimization", priority: "low", status: "todo", assignee: null, dueDate: new Date("2026-07-01") },
  ];

  const tasksForMobileApp = [
    { title: "Set up React Native project", priority: "high", status: "done", assignee: "Bob", dueDate: new Date("2026-05-20") },
    { title: "Implement offline storage layer", priority: "high", status: "in-progress", assignee: "Charlie", dueDate: new Date("2026-06-10") },
    { title: "Build push notification system", priority: "medium", status: "todo", assignee: "Alice", dueDate: new Date("2026-06-25") },
    { title: "Design app icon and splash screen", priority: "low", status: "done", assignee: "Alice", dueDate: new Date("2026-05-25") },
    { title: "User acceptance testing", priority: "medium", status: "todo", assignee: null, dueDate: new Date("2026-07-15") },
  ];

  for (const task of tasksForWebApp) {
    await prisma.task.create({ data: { ...task, projectId: webApp.id } });
  }

  for (const task of tasksForMobileApp) {
    await prisma.task.create({ data: { ...task, projectId: mobileApp.id } });
  }

  console.log("✅ Seeded 2 projects with 5 tasks each");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
