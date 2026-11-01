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
    isActive: true,
  },
  {
    name: "Glowify Matcha Pore Gel Cleanser",
    slug: "glowify-matcha-pore-gel-cleanser",
    category: "cleanser",
    skinType: "combination",
    concern: "acne",
    price: 88000,
    description:
      "Gel pembersih dengan ekstrak matcha dan antioksidan untuk menyegarkan area T-zone tanpa mengeringkan pipi.",
    ingredients: "Camellia Sinensis Leaf Extract, Panthenol, Zinc PCA, Betaine",
    imageUrl: "https://placehold.co/600x600/d1fae5/065f46?text=Matcha+Cleanser",
    isActive: true,
  },
  {
    name: "Glowify Brightening Rice Wash",
    slug: "glowify-brightening-rice-wash",
    category: "cleanser",
    skinType: "all",
    concern: "dullness",
    price: 84000,
    description:
      "Pembersih wajah dengan ekstrak beras fermentasi untuk membantu kulit tampak lebih bersih dan cerah alami.",
    ingredients: "Oryza Sativa Extract, Niacinamide, Licorice Root, Glycerin",
    imageUrl: "https://placehold.co/600x600/f3f4f6/374151?text=Rice+Wash",
    isActive: true,
  },
  {
    name: "Glowify Micellar Soothing Gel",
    slug: "glowify-micellar-soothing-gel",
    category: "cleanser",
    skinType: "sensitive",
    concern: "hydration",
    price: 76000,
    description:
      "Gel pembersih bebas pewangi yang mengangkat sisa sunscreen dan makeup ringan dalam satu langkah.",
    ingredients: "Chamomile Extract, Allantoin, Hyaluronic Acid, Panthenol",
    imageUrl: "https://placehold.co/600x600/e0e7ff/3730a3?text=Micellar+Gel",
    isActive: true,
  },

  // 7-12: Toner
  {
    name: "Glowify Cica Calming Toner",
    slug: "glowify-cica-calming-toner",
    category: "toner",
    skinType: "sensitive",
    concern: "barrier",
    price: 92000,
    description:
      "Toner hidrasi ringan untuk menenangkan kemerahan dan mengembalikan kelembapan setelah mencuci muka.",
    ingredients: "Centella Asiatica 5%, Madecassoside, Hyaluronic Acid, Beta-Glucan",
    imageUrl: "https://placehold.co/600x600/e0f2fe/075985?text=Cica+Toner",
    isActive: true,
  },
  {
    name: "Glowify BHA Pore Refining Toner",
    slug: "glowify-bha-pore-refining-toner",
    category: "toner",
    skinType: "oily",
    concern: "acne",
    price: 98000,
    description:
      "Toner eksfoliasi ringan untuk membantu mengangkat sel kulit mati dan mengontrol produksi sebum.",
    ingredients: "Betaine Salicylate 2%, Witch Hazel, Niacinamide, Tea Tree",
    imageUrl: "https://placehold.co/600x600/dcfce7/14532d?text=BHA+Toner",
    isActive: true,
  },
  {
    name: "Glowify 7x Hyalu Dew Essence Toner",
    slug: "glowify-7x-hyalu-dew-essence-toner",
    category: "toner",
    skinType: "dry",
    concern: "hydration",
    price: 105000,
    description:
      "Essence toner dengan 7 ukuran molekul Hyaluronic Acid untuk hidrasi mendalam hingga lapisan kulit.",
    ingredients: "Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Panthenol, Trehalose",
    imageUrl: "https://placehold.co/600x600/dbeafe/1e40af?text=Hyalu+Toner",
    isActive: true,
  },
  {
    name: "GlowifyPHA Glow Exfoliating Toner",
    slug: "glowify-pha-glow-exfoliating-toner",
    category: "toner",
    skinType: "combination",
    concern: "dullness",
    price: 102000,
    description:
      "Toner eksfoliasi lembut dengan PHA yang membantu menghaluskan tekstur kulit tanpa rasa perih.",
    ingredients: "Gluconolactone 3%, Lactic Acid, Niacinamide, Aloe Vera",
    imageUrl: "https://placehold.co/600x600/fef3c7/92400e?text=PHA+Toner",
    isActive: true,
  },
  {
    name: "Glowify Rose Water Balancing Toner",
    slug: "glowify-rose-water-balancing-toner",
    category: "toner",
    skinType: "all",
    concern: "hydration",
    price: 89000,
    description:
      "Toner penyegar dengan air mawar damask untuk menyeimbangkan pH kulit dan memberi kesegaran instan.",
    ingredients: "Rosa Damascena Flower Water, Glycerin, Allantoin, Panthenol",
    imageUrl: "https://placehold.co/600x600/ffe4e6/9f1239?text=Rose+Toner",
    isActive: true,
  },
  {
    name: "Glowify Mugwort Barrier Mist Toner",
    slug: "glowify-mugwort-barrier-mist-toner",
    category: "toner",
    skinType: "sensitive",
    concern: "acne",
    price: 96000,
    description:
      "Toner semprot praktis dengan ekstrak mugwort untuk meredakan kulit reaktif dan berjerawat.",
    ingredients: "Artemisia Vulgaris Extract, Centella Asiatica, Ceramide NP",
    imageUrl: "https://placehold.co/600x600/ecfccb/3f6212?text=Mugwort+Toner",
    isActive: true,
  },

  // 13-18: Serum
  {
    name: "Glowify Niacinamide 10% Glow Serum",
    slug: "glowify-niacinamide-10-glow-serum",
    category: "serum",
    skinType: "combination",
    concern: "dullness",
    price: 119000,
    description:
      "Serum pencerah harian untuk membantu menyamarkan noda bekas jerawat dan meratakan warna kulit.",
    ingredients: "Niacinamide 10%, Zinc PCA 1%, Alpha Arbutin, Licorice Root Extract",
    imageUrl: "https://placehold.co/600x600/fef3c7/92400e?text=Niacinamide+Serum",
    isActive: true,
  },
  {
    name: "Glowify Peptide Firming Serum",
    slug: "glowify-peptide-firming-serum",
    category: "serum",
    skinType: "dry",
    concern: "aging",
    price: 149000,
    description:
      "Serum anti-aging dengan multi-peptide untuk membantu menjaga elastisitas dan kekenyalan kulit.",
    ingredients: "Copper Tripeptide-1, Matrixyl 3000, Sodium Hyaluronate, Panthenol",
    imageUrl: "https://placehold.co/600x600/fae8ff/86198f?text=Peptide+Serum",
    isActive: true,
  },
  {
    name: "Glowify Acne Calm Centella Serum",
    slug: "glowify-acne-calm-centella-serum",
    category: "serum",
    skinType: "oily",
    concern: "acne",
    price: 115000,
    description:
      "Serum khusus kulit berjerawat untuk membantu menenangkan jerawat aktif dan mengurangi kemerahan.",
    ingredients: "Salicylic Acid 0.5%, Centella Asiatica, Tea Tree, Zinc PCA",
    imageUrl: "https://placehold.co/600x600/dcfce7/166534?text=Acne+Serum",
    isActive: true,
  },
  {
    name: "Glowify Vitamin C 15% Radiance Serum",
    slug: "glowify-vitamin-c-15-radiance-serum",
    category: "serum",
    skinType: "all",
    concern: "dullness",
    price: 139000,
    description:
      "Serum antioksidan dengan Vitamin C stabil untuk membantu mencerahkan kulit kusam dan melindungi dari radikal bebas.",
    ingredients: "Ethyl Ascorbic Acid 15%, Ferulic Acid, Vitamin E, Hyaluronic Acid",
    imageUrl: "https://placehold.co/600x600/ffedd5/9a3412?text=Vit+C+Serum",
    isActive: true,
  },
  {
    name: "Glowify Bakuchiol Youth Renewal Serum",
    slug: "glowify-bakuchiol-youth-renewal-serum",
    category: "serum",
