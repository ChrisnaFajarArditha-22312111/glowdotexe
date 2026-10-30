import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SEED_PRODUCTS = [
  // 1-6: Cleanser
  {
    name: "Glowify Gentle Amino Cleanser",
    slug: "glowify-gentle-amino-cleanser",
    category: "cleanser",
    skinType: "sensitive",
    concern: "barrier",
    price: 79000,
    description:
      "Pembersih wajah berbusa lembut dengan pH seimbang yang membersihkan kotoran tanpa membuat kulit terasa tertarik.",
    ingredients: "Sodium Cocoyl Glutamate, Panthenol, Centella Asiatica Extract, Glycerin",
    imageUrl: "https://placehold.co/600x600/fce7f3/9d174d?text=Gentle+Cleanser",
    isActive: true,
  },
  {
    name: "Glowify Salicylic Clear Wash",
    slug: "glowify-salicylic-clear-wash",
    category: "cleanser",
    skinType: "oily",
    concern: "acne",
    price: 85000,
    description:
      "Sabun cuci muka dengan BHA untuk membantu membersihkan pori-pori tersumbat dan mengurangi minyak berlebih.",
    ingredients: "Salicylic Acid 1%, Tea Tree Leaf Oil, Niacinamide, Allantoin",
    imageUrl: "https://placehold.co/600x600/dcfce7/166534?text=Salicylic+Wash",
    isActive: true,
  },
  {
    name: "Glowify Hydra Milk Cleanser",
    slug: "glowify-hydra-milk-cleanser",
    category: "cleanser",
    skinType: "dry",
    concern: "hydration",
    price: 82000,
    description:
      "Pembersih wajah bertekstur susu yang lembut untuk mengangkat debu sekaligus menjaga kelembapan alami kulit kering.",
    ingredients: "Oat Kernel Extract, Ceramide NP, Squalane, Glycerin",
    imageUrl: "https://placehold.co/600x600/fef9c3/854d0e?text=Milk+Cleanser",
