const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Event = require("./models/Event");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const seedEvents = async () => {
  try {
    await Event.deleteMany();

    await Event.insertMany([
      {
        title: "Summer Music Festival 2026",
        description: "Outdoor live music festival featuring top artists.",
        date: new Date("2026-06-15"),
        location: "Central Park, New York",
        category: "Music",
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063",
        capacity: 500,
        price: 50
      },
      {
        title: "AI & Machine Learning Summit",
        description: "Conference on AI trends and innovations.",
        date: new Date("2026-03-10"),
        location: "San Francisco",
        category: "Technology",
        image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
        capacity: 300,
        price: 120
      },
      {
        title: "City Marathon 2026",
        description: "Annual marathon open for all age groups.",
        date: new Date("2026-02-20"),
        location: "Chicago",
        category: "Sports",
        image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5",
        capacity: 1000,
        price: 30
      },
      {
        title: "Modern Art Exhibition",
        description: "Showcasing contemporary artworks.",
        date: new Date("2026-05-12"),
        location: "National Art Gallery",
        category: "Arts",
        image: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b",
        capacity: 200,
        price: 25
      },
      {
        title: "Full Stack Web Development Workshop",
        description: "Hands-on MERN stack workshop.",
        date: new Date("2026-01-25"),
        location: "Online Event",
        category: "Education",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        capacity: 150,
        price: 80
      }
    ]);

    console.log("Events seeded successfully!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedEvents();
