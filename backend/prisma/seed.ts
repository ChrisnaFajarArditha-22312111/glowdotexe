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
    skinType: "sensitive",
    concern: "aging",
    price: 145000,
    description:
      "Alternatif retinol berbasis tumbuhan yang lembut untuk membantu menyamarkan garis halus tanpa iritasi.",
    ingredients: "Bakuchiol 1%, Squalane, Ceramide NP, Bisabolol",
    imageUrl: "https://placehold.co/600x600/f3e8ff/6b21a8?text=Bakuchiol+Serum",
    isActive: true,
  },
  {
    name: "Glowify B5 Deep Barrier Serum",
    slug: "glowify-b5-deep-barrier-serum",
    category: "serum",
    skinType: "dry",
    concern: "barrier",
    price: 124000,
    description:
      "Serum pemulih skin barrier dengan Panthenol B5 tinggi untuk kulit dehidrasi dan mudah mengelupas.",
    ingredients: "Panthenol 5%, Madecassoside, Sodium Hyaluronate, Allantoin",
    imageUrl: "https://placehold.co/600x600/e0f2fe/0369a1?text=B5+Barrier+Serum",
    isActive: true,
  },

  // 19-24: Moisturizer
  {
    name: "Glowify 5x Ceramide Barrier Gel",
    slug: "glowify-5x-ceramide-barrier-gel",
    category: "moisturizer",
    skinType: "dry",
    concern: "hydration",
    price: 129000,
    description:
      "Pelembap gel-cream dengan 5 jenis ceramide untuk mengunci kelembapan dan memperkuat skin barrier.",
    ingredients: "Ceramide NP, Ceramide AP, Ceramide EOP, Squalane, Hyaluronic Acid",
    imageUrl: "https://placehold.co/600x600/ede9fe/5b21b6?text=Ceramide+Gel",
    isActive: true,
  },
  {
    name: "Glowify Oil-Free Matte Moisturizer",
    slug: "glowify-oil-free-matte-moisturizer",
    category: "moisturizer",
    skinType: "oily",
    concern: "acne",
    price: 109000,
    description:
      "Pelembap ringan bebas minyak yang cepat meresap dan membantu mengontrol kilap sepanjang hari.",
    ingredients: "Centella Asiatica, Panthenol, Green Tea Extract, Zinc PCA",
    imageUrl: "https://placehold.co/600x600/d1fae5/065f46?text=Matte+Moisturizer",
    isActive: true,
  },
  {
    name: "Glowify Cica Panthenol Soothing Cream",
    slug: "glowify-cica-panthenol-soothing-cream",
    category: "moisturizer",
    skinType: "sensitive",
    concern: "barrier",
    price: 118000,
    description:
      "Krim pelembap lembut bebas alkohol dan parfum untuk menenangkan kulit sensitif yang kemerahan.",
    ingredients: "Centella Asiatica, Panthenol, Shea Butter, Bisabolol",
    imageUrl: "https://placehold.co/600x600/fce7f3/831843?text=Cica+Cream",
    isActive: true,
  },
  {
    name: "Glowify Marine Collagen Night Cream",
    slug: "glowify-marine-collagen-night-cream",
    category: "moisturizer",
    skinType: "dry",
    concern: "aging",
    price: 138000,
    description:
      "Krim malam kaya nutrisi untuk membantu menjaga kekencangan dan kelembapan kulit selama tidur.",
    ingredients: "Hydrolyzed Collagen, Peptide Complex, Squalane, Ceramide",
    imageUrl: "https://placehold.co/600x600/e0e7ff/312e81?text=Collagen+Cream",
    isActive: true,
  },
  {
    name: "Glowify Symwhite Brightening Gel Cream",
    slug: "glowify-symwhite-brightening-gel-cream",
    category: "moisturizer",
    skinType: "combination",
    concern: "dullness",
    price: 122000,
    description:
      "Pelembap ringan untuk membantu mencerahkan tampilan kulit kusam sekaligus menjaga hidrasi seimbang.",
    ingredients: "SymWhite 377, Niacinamide, Glutathione, Hyaluronic Acid",
    imageUrl: "https://placehold.co/600x600/fef9c3/713f12?text=Bright+Gel",
    isActive: true,
  },
  {
    name: "Glowify Daily Hydra Water Cream",
    slug: "glowify-daily-hydra-water-cream",
    category: "moisturizer",
    skinType: "all",
    concern: "hydration",
    price: 105000,
    description:
      "Pelembap berbahan dasar air yang menyegarkan dan nyaman dipakai di bawah sunscreen maupun makeup.",
    ingredients: "Sodium Hyaluronate, Aloe Barbadensis, Glycerin, Panthenol",
    imageUrl: "https://placehold.co/600x600/cffafe/155e75?text=Water+Cream",
    isActive: true,
  },

  // 25-30: Sunscreen
  {
    name: "Glowify Aqua UV Shield SPF 50 PA++++",
    slug: "glowify-aqua-uv-shield-spf50",
    category: "sunscreen",
    skinType: "all",
    concern: "dullness",
    price: 99000,
    description:
      "Sunscreen bertekstur water-gel tanpa whitecast yang melindungi kulit dari sinar UVA dan UVB.",
    ingredients: "UV Filters, Niacinamide, Hyaluronic Acid, Vitamin E",
    imageUrl: "https://placehold.co/600x600/ffedd5/9a3412?text=Aqua+Sunscreen",
    isActive: true,
  },
  {
    name: "Glowify Matte Sebum Sun Gel SPF 50",
    slug: "glowify-matte-sebum-sun-gel-spf50",
    category: "sunscreen",
    skinType: "oily",
    concern: "acne",
    price: 104000,
    description:
      "Sunscreen dengan hasil akhir matte yang tidak menyumbat pori dan cocok untuk kulit berminyak.",
    ingredients: "UV Filters, Silica, Tea Tree Extract, Centella Asiatica",
    imageUrl: "https://placehold.co/600x600/dcfce7/14532d?text=Matte+Sunscreen",
    isActive: true,
  },
  {
    name: "Glowify Mineral Physical Sunscreen SPF 45",
    slug: "glowify-mineral-physical-sunscreen-spf45",
    category: "sunscreen",
    skinType: "sensitive",
    concern: "barrier",
    price: 112000,
    description:
      "Physical sunscreen dengan Zinc Oxide yang lembut untuk kulit sensitif dan rentan iritasi.",
    ingredients: "Zinc Oxide, Titanium Dioxide, Centella Asiatica, Ceramide NP",
    imageUrl: "https://placehold.co/600x600/f1f5f9/334155?text=Mineral+Sunscreen",
    isActive: true,
  },
  {
    name: "Glowify Dewy Ceramide Sun Cream SPF 50",
    slug: "glowify-dewy-ceramide-sun-cream-spf50",
    category: "sunscreen",
    skinType: "dry",
    concern: "hydration",
    price: 108000,
    description:
      "Sunscreen melembapkan dengan ceramide untuk menjaga kulit kering tetap kenyal di bawah sinar matahari.",
    ingredients: "UV Filters, Ceramide NP, Squalane, Panthenol",
    imageUrl: "https://placehold.co/600x600/fef3c7/92400e?text=Dewy+Sunscreen",
    isActive: true,
  },
  {
    name: "Glowify Tone-Up Bright UV Mist SPF 50",
    slug: "glowify-tone-up-bright-uv-mist-spf50",
    category: "sunscreen",
    skinType: "combination",
    concern: "dullness",
    price: 115000,
    description:
      "Sunscreen spray praktis untuk reapply di siang hari dengan efek cerah natural tanpa merusak makeup.",
    ingredients: "UV Filters, Niacinamide, Vitamin E, Rose Water",
    imageUrl: "https://placehold.co/600x600/ffe4e6/9f1239?text=UV+Mist",
    isActive: true,
  },
  {
    name: "Glowify Age-Defense Peptide Sun Lotion SPF 50",
    slug: "glowify-age-defense-peptide-sun-lotion",
    category: "sunscreen",
    skinType: "all",
    concern: "aging",
    price: 120000,
    description:
      "Sunscreen harian dengan antioksidan dan peptide untuk membantu mencegah penuaan dini akibat sinar UV.",
    ingredients: "UV Filters, Peptide Complex, Vitamin E, Coenzyme Q10",
    imageUrl: "https://placehold.co/600x600/fae8ff/701a75?text=Peptide+Sunscreen",
    isActive: true,
  },
];

const SEED_PARTNERS = [
  {
    businessName: "Klinik Estetika Cantika",
    partnerType: "klinik",
    contactName: "dr. Nadia Putri",
    phone: "081234567890",
    email: "nadia@klinikcantika.id",
    address: "Jl. Sudirman No. 45, Bandar Lampung",
    notes: "Tertarik menyediakan paket Glowify untuk pasien pasca-treatment.",
    status: "approved",
  },
  {
    businessName: "Toko Kosmetik Mekar",
    partnerType: "toko",
    contactName: "Rina Wijaya",
    phone: "081298765432",
    email: "mekar.beauty@gmail.com",
    address: "Jl. Ahmad Yani No. 12, Metro",
    notes: "Ingin menjadi stokis resmi untuk area Metro dan sekitarnya.",
    status: "pending",
  },
  {
    businessName: "GlowShop Reseller Lampung",
    partnerType: "reseller",
    contactName: "Dimas Pratama",
    phone: "085611223344",
    email: "dimas.glowshop@gmail.com",
    address: "Jl. Teuku Umar No. 88, Bandar Lampung",
    notes: "Fokus penjualan melalui marketplace dan live streaming.",
    status: "pending",
  },
  {
    businessName: "Apotek Sehat Sentosa",
    partnerType: "toko",
    contactName: "Budi Santoso",
    phone: "082144556677",
    email: "apotek.sentosa@yahoo.com",
    address: "Jl. Kartini No. 5, Pringsewu",
    notes: "Pengajuan tahap awal, menunggu kelengkapan dokumen izin usaha.",
    status: "rejected",
  },
];

async function main() {
  const passwordHash = await bcrypt.hash("admin123", 10);

  await prisma.admin.upsert({
    where: { email: "admin@glowify.id" },
    update: { name: "Admin Glowify", passwordHash },
    create: {
      email: "admin@glowify.id",
      name: "Admin Glowify",
      passwordHash,
    },
  });

  for (const product of SEED_PRODUCTS) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  const existingPartners = await prisma.partnerApplication.count();
  if (existingPartners === 0) {
    await prisma.partnerApplication.createMany({
      data: SEED_PARTNERS,
    });
  }

  console.log(
    `Seed selesai: 1 admin, ${SEED_PRODUCTS.length} produk, ${SEED_PARTNERS.length} pengajuan mitra.`
  );
}

main()
  .catch((err) => {
    console.error("Gagal menjalankan seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
