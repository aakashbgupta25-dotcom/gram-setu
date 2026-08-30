import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding GramSetu database with realistic Maharashtra rural enterprise data...');

  // Clean existing data
  await prisma.auditLog.deleteMany();
  await prisma.review.deleteMany();
  await prisma.shipment.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.document.deleteMany();
  await prisma.productBatch.deleteMany();
  await prisma.product.deleteMany();
  await prisma.entrepreneurProfile.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('Password123!', 10);

  // 1. Admin Account
  const admin = await prisma.user.create({
    data: {
      name: 'Dr. Anil Deshmukh (Verification Lead)',
      email: 'admin@gramsetu.in',
      phone: '+91 98220 11223',
      passwordHash,
      role: 'ADMIN',
    },
  });

  // 2. Logistics Partner Account
  const logisticsPartner = await prisma.user.create({
    data: {
      name: 'MahaRural Logistics (Shri. Ganesh Transport)',
      email: 'logistics@gramsetu.in',
      phone: '+91 94230 44556',
      passwordHash,
      role: 'LOGISTICS',
    },
  });

  // 3. Customer Account
  const customer = await prisma.user.create({
    data: {
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      phone: '+91 98190 77889',
      passwordHash,
      role: 'CUSTOMER',
    },
  });

  // 4. Entrepreneur Account 1: Savita Gaikwad (Mahabaleshwar)
  const entrepreneur1User = await prisma.user.create({
    data: {
      name: 'Savita Gaikwad',
      email: 'savita@gramsetu.in',
      phone: '+91 98501 23456',
      passwordHash,
      role: 'ENTREPRENEUR',
    },
  });

  const profile1 = await prisma.entrepreneurProfile.create({
    data: {
      userId: entrepreneur1User.id,
      businessName: 'Sahyadri Organic Strawberry Products',
      village: 'Mahabaleshwar Rural',
      district: 'Satara',
      description: 'Women-led self-help collective producing 100% natural organic strawberry preserves, syrups, and dried fruit snacks from the Sahyadri hills.',
      verificationStatus: 'VERIFIED',
      contactPhone: '+91 98501 23456',
    },
  });

  // Entrepreneur Account 2: Ramesh Chaugule (Kolhapur)
  const entrepreneur2User = await prisma.user.create({
    data: {
      name: 'Ramesh Chaugule',
      email: 'ramesh@gramsetu.in',
      phone: '+91 97633 45678',
      passwordHash,
      role: 'ENTREPRENEUR',
    },
  });

  const profile2 = await prisma.entrepreneurProfile.create({
    data: {
      userId: entrepreneur2User.id,
      businessName: 'Kolhapuri Royal Heritage Crafts',
      village: 'Kagal',
      district: 'Kolhapur',
      description: 'Traditional 3rd-generation leather artisan family crafting authentic handmade Kolhapuri Chappals using vegetable-tanned leather.',
      verificationStatus: 'VERIFIED',
      contactPhone: '+91 97633 45678',
    },
  });

  // Entrepreneur Account 3: Sujata Sawant (Ratnagiri)
  const entrepreneur3User = await prisma.user.create({
    data: {
      name: 'Sujata Sawant',
      email: 'sujata@gramsetu.in',
      phone: '+91 94211 88990',
      passwordHash,
      role: 'ENTREPRENEUR',
    },
  });

  const profile3 = await prisma.entrepreneurProfile.create({
    data: {
      userId: entrepreneur3User.id,
      businessName: 'Konkan Krushi Udyog Self Help Group',
      village: 'Ratnagiri Rural',
      district: 'Ratnagiri',
      description: 'Coastal Konkan women enterprise specializing in pure Kokum Agal, Alphonso Mango Pulp, and traditional spices.',
      verificationStatus: 'VERIFIED',
      contactPhone: '+91 94211 88990',
    },
  });

  // Products & Batches
  // Product 1: Mahabaleshwar Organic Strawberry Jam
  const product1 = await prisma.product.create({
    data: {
      entrepreneurId: profile1.id,
      title: 'Mahabaleshwar Natural Strawberry Preserve',
      description: 'Handcrafted in small batches using sun-ripened Mahabaleshwar strawberries and natural unrefined cane sugar. Free from artificial colorings or corn syrup.',
      category: 'Food Processing & Preserves',
      price: 240,
      stock: 85,
      originVillage: 'Mahabaleshwar',
      originDistrict: 'Satara',
      story: 'Sourced directly from 12 smallholder farm families in Satara. Our women self-help group boils fresh strawberries within 4 hours of harvest to lock in authentic flavor.',
      status: 'VERIFIED',
      imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=800',
    },
  });

  const batch1 = await prisma.productBatch.create({
    data: {
      productId: product1.id,
      batchNo: 'BATCH-STAW-2026-01',
      manufactureDate: '2026-08-15',
      expiryDate: '2027-08-15',
      qrId: 'STAW-SATARA-88219',
      verificationStatus: 'VERIFIED',
      notes: 'FSSAI Approved, 100% Organic Batch Sample Tested at Satara District Lab.',
    },
  });

  // Product 2: Authentic Handmade Kolhapuri Chappal
  const product2 = await prisma.product.create({
    data: {
      entrepreneurId: profile2.id,
      title: 'Authentic Handcrafted Leather Kolhapuri Chappal',
      description: 'Traditional vegetable-tanned leather footwear handcrafted with hand-braided straps and intricate stitch patterns.',
      category: 'Handicrafts & Leatherwork',
      price: 1450,
      stock: 30,
      originVillage: 'Kagal',
      originDistrict: 'Kolhapur',
      story: 'Crafted using centuries-old heritage techniques passed down across three generations in Kolhapur district. Each pair takes over 40 hours of meticulous hand-assembly.',
      status: 'VERIFIED',
      imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800',
    },
  });

  await prisma.productBatch.create({
    data: {
      productId: product2.id,
      batchNo: 'BATCH-KOLH-2026-04',
      manufactureDate: '2026-08-01',
      qrId: 'KOLH-CRAFT-90412',
      verificationStatus: 'VERIFIED',
      notes: 'GI Tag Authenticated Kolhapuri Handicraft Batch.',
    },
  });

  // Product 3: Pure Konkan Kokum Agal
  const product3 = await prisma.product.create({
    data: {
      entrepreneurId: profile3.id,
      title: 'Pure Konkan Wild Kokum Agal (Unsoured Extract)',
      description: 'Traditional unsalted pure extracts of wild Garcinia indica (Kokum) fruits from the Konkan coast. Ideal for Solkadhi and refreshing cooling drinks.',
      category: 'Food Processing & Preserves',
      price: 180,
      stock: 120,
      originVillage: 'Ratnagiri',
      originDistrict: 'Ratnagiri',
      story: 'Wild harvested from coastal forests by local village self-help groups. Kokum is naturally rich in anti-oxidants and hydroxycitric acid.',
      status: 'VERIFIED',
      imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800',
    },
  });

  await prisma.productBatch.create({
    data: {
      productId: product3.id,
      batchNo: 'BATCH-KOKM-2026-02',
      manufactureDate: '2026-07-20',
      qrId: 'RATN-KOKM-55310',
      verificationStatus: 'VERIFIED',
      notes: 'FSSAI Verified, Chemical Preservative Free.',
    },
  });

  // Documents
  await prisma.document.create({
    data: {
      ownerId: entrepreneur1User.id,
      type: 'FSSAI',
      fileName: 'FSSAI_License_Sahyadri_Organic.pdf',
      storageKey: 'docs/fssai_sahyadri_2026.pdf',
      verificationStatus: 'APPROVED',
      reviewerNote: 'FSSAI License verified against state food safety portal.',
    },
  });

  await prisma.document.create({
    data: {
      ownerId: entrepreneur2User.id,
      type: 'ARTISAN_CARD',
      fileName: 'Artisan_Identity_Card_Ramesh.pdf',
      storageKey: 'docs/artisan_card_ramesh.pdf',
      verificationStatus: 'APPROVED',
      reviewerNote: 'Government Artisan ID verified.',
    },
  });

  // Demo Sample Order & Shipment
  const order = await prisma.order.create({
    data: {
      customerId: customer.id,
      totalAmount: 480,
      paymentStatus: 'COMPLETED',
      orderStatus: 'IN_TRANSIT',
      shippingAddress: 'Flat 402, Sai Heights, Baner, Pune, Maharashtra - 411045',
      recipientName: 'Rahul Sharma',
      recipientPhone: '+91 98190 77889',
      items: {
        create: [
          {
            productId: product1.id,
            quantity: 2,
            unitPrice: 240,
          },
        ],
      },
    },
  });

  await prisma.shipment.create({
    data: {
      orderId: order.id,
      partnerId: logisticsPartner.id,
      originDistrict: 'Satara',
      destinationDistrict: 'Pune',
      trackingStatus: 'IN_TRANSIT',
      estimatedDelivery: '2026-09-02',
      trackingHistory: JSON.stringify([
        { status: 'PICKUP_REQUESTED', location: 'Mahabaleshwar, Satara', timestamp: '2026-08-29T10:00:00Z', note: 'Pickup scheduled with Sahyadri SHG' },
        { status: 'PARTNER_ASSIGNED', location: 'Satara District Hub', timestamp: '2026-08-29T14:30:00Z', note: 'Package assigned to Shri. Ganesh Transport' },
        { status: 'IN_TRANSIT', location: 'Satara-Pune Express Highway', timestamp: '2026-08-30T08:15:00Z', note: 'En route to Pune Regional Distribution Center' },
      ]),
    },
  });

  // Audit Logs
  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: 'PRODUCT_VERIFIED',
      entityType: 'Product',
      entityId: product1.id,
      details: 'Approved product listing and batch STAW-SATARA-88219.',
    },
  });

  console.log('Seeding completed successfully!');
  console.log('Demo Credentials:');
  console.log('----------------------------------------------------');
  console.log('ADMIN:       admin@gramsetu.in     / Password123!');
  console.log('ENTREPRENEUR: savita@gramsetu.in    / Password123!');
  console.log('LOGISTICS:   logistics@gramsetu.in / Password123!');
  console.log('CUSTOMER:    rahul@gmail.com       / Password123!');
  console.log('----------------------------------------------------');
}

main()
  .catch((e) => {
    console.error('Seeding Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
