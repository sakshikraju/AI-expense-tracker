// backend/seed/seed.js
import sequelize from "../config/db.js";
import Expense from "../models/Expense.js";
import Revenue from "../models/Revenue.js";
import User from "../models/User.js";

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log(" Database synced");

    const user = await User.create({
      id: 1,
      name: "Sakshi",
      budget: 30000,
    });

    await Revenue.bulkCreate([
      { title: "Salary July", amount: 50000, date: "2025-07-01", userId: user.id },
      { title: "Freelance", amount: 8000, date: "2025-07-15", userId: user.id },
    ]);

    await Expense.bulkCreate([
      { title: "Rent", amount: 12000, category: "Housing", date: "2025-07-05", userId: user.id },
      { title: "Groceries", amount: 4000, category: "Food", date: "2025-07-07", userId: user.id },
      { title: "Netflix", amount: 499, category: "Entertainment", date: "2025-07-03", userId: user.id },
      { title: "Bus pass", amount: 800, category: "Transport", date: "2025-07-10", userId: user.id },
    ]);

    console.log(" Database seeded successfully!");
    process.exit(0);
  } catch (e) {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  }
}

seed();
