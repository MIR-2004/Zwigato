import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Restaurant } from '../models/Restaurant.js';
import { Food } from '../models/Food.js';
import { User } from '../models/User.js';
import { logger } from '../utils/logger.js';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../../../.env') });

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gourmet-motion-delivery';
    await mongoose.connect(mongoUri);
    logger.info('Database connected for seeding...');

    // Clear existing data
    await Restaurant.deleteMany({});
    await Food.deleteMany({});
    await User.deleteMany({});
    logger.info('Cleared existing collections.');

    // Seed Admin and standard users
    const adminUser = await User.create({
      name: 'Chef Administrator',
      email: 'admin@gourmet.com',
      password: 'adminpassword123', // Will be hashed by pre-save hook
      role: 'admin',
      phone: '+15550199',
      addresses: ['123 Haute Couture Blvd, Paris']
    });

    const standardUser = await User.create({
      name: 'Mir Saif Ali',
      email: 'user@gourmet.com',
      password: 'userpassword123', // Will be hashed by pre-save hook
      role: 'customer',
      phone: '+15550144',
      addresses: ['456 Champs-Élysées, Paris']
    });

    logger.info('Users seeded (Admin: admin@gourmet.com, User: user@gourmet.com).');

    // Seed Restaurants
    const r1 = await Restaurant.create({
      name: "L'Étoile Noir",
      description: "An intimate Parisian sensory experience. Treating classical haute cuisine through a lens of moody romanticism and premium, organic French ingredients.",
      address: "18 Rue Royale, Paris",
      rating: 4.9,
      cuisines: ["French", "Fine Dining", "Organic"],
      logo: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=100&auto=format&fit=crop",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop",
      bannerImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&auto=format&fit=crop"
    });

    const r2 = await Restaurant.create({
      name: "Gastronome Fusion",
      description: "Modern progressive fusion dining. Harmonizing Japanese precision techniques with vibrant South American profiles inside an avant-garde dark-canvas hall.",
      address: "88 Shiodome District, Tokyo",
      rating: 4.8,
      cuisines: ["Gastronomy", "Japanese", "Fusion"],
      logo: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=100&auto=format&fit=crop",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop",
      bannerImage: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&auto=format&fit=crop"
    });

    const r3 = await Restaurant.create({
      name: "The Velvet Apron",
      description: "Sustainably sourced, micro-seasonal organic gastronomy. Presenting nutrient-dense dishes as visually stunning, geometric culinary art.",
      address: "32 Green Garden Lane, California",
      rating: 4.7,
      cuisines: ["Organic", "Healthy", "Vegetarian"],
      logo: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=100&auto=format&fit=crop",
      image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&auto=format&fit=crop",
      bannerImage: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&auto=format&fit=crop"
    });

    logger.info('Restaurants seeded successfully.');

    // Seed Food Items
    const foods = [
      // L'Étoile Noir Menu
      {
        restaurantId: r1._id,
        name: "Braised Short Ribs Noir",
        description: "36-hour slow-cooked organic wagyu beef, glaze reduction of black garlic and vintage Cabernet, served over butter-whipped parsnip mousseline.",
        price: 48.00,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop",
        category: "Mains",
        tags: ["chef-special", "organic"],
        rating: 4.9,
        reviews: [
          {
            userId: standardUser._id,
            userName: "Mir Saif Ali",
            rating: 5,
            comment: "An absolute masterpiece. The parsnip mousseline is velvety smooth, and the beef melts in your mouth."
          }
        ]
      },
      {
        restaurantId: r1._id,
        name: "Black Truffle Tartlet",
        description: "Flaky wild-grain puff pastry, cream of caramelized forest chanterelles, topped with freshly shaved Perigord winter truffles and gold leaf.",
        price: 26.00,
        image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800&auto=format&fit=crop",
        category: "Starters",
        tags: ["chef-special"],
        rating: 4.8
      },
      {
        restaurantId: r1._id,
        name: "Valrhona Soufflé",
        description: "70% single-origin dark chocolate soufflé, center of molten lavender honey, served with Madagascar vanilla-bean gelato.",
        price: 18.00,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop",
        category: "Desserts",
        tags: ["organic"],
        rating: 5.0
      },

      // Gastronome Fusion Menu
      {
        restaurantId: r2._id,
        name: "Wagyu Tataki & Chimichurri",
        description: "Seared A5 Wagyu slices, Japanese sea salt, topped with a micro-herb Peruvian chive chimichurri and citrus yuzu drizzle.",
        price: 42.00,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop",
        category: "Mains",
        tags: ["chef-special"],
        rating: 4.7
      },
      {
        restaurantId: r2._id,
        name: "Crispy Rice & Spicy Tuna",
        description: "Pan-fried sushi rice cakes topped with spicy bluefin tartare, thinly sliced fresh jalapeno, and aged sweet soy reduction.",
        price: 22.00,
        image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800&auto=format&fit=crop",
        category: "Starters",
        tags: ["organic"],
        rating: 4.9
      },

      // The Velvet Apron Menu
      {
        restaurantId: r3._id,
        name: "Heirloom Beet & Goat Cheese",
        description: "Golden and ruby organic beets, whipped local honey goat cheese, organic toasted pistachio dust, dressed in orange blossom reduction.",
        price: 19.50,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop",
        category: "Salads",
        tags: ["organic", "vegan"],
        rating: 4.6
      },
      {
        restaurantId: r3._id,
        name: "Geometric Garden Harvest",
        description: "Deconstructed roasted garden vegetables, pureed spinach and pea textures, organic quinoa crisps, with avocado-herb emulsion.",
        price: 31.00,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop",
        category: "Mains",
        tags: ["organic", "vegan", "chef-special"],
        rating: 4.8
      }
    ];

    await Food.insertMany(foods);
    logger.info('Gourmet dishes seeded successfully.');

    mongoose.disconnect();
    logger.info('Database disconnected. Seeding completed.');
  } catch (error: any) {
    logger.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedData();
