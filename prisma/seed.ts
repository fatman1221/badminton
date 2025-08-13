import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('开始初始化数据库...')

  // 创建分类
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: '羽毛球拍' },
      update: {},
      create: {
        name: '羽毛球拍',
        description: '专业级羽毛球拍，适合各种水平',
        image: '/images/categories/rackets.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: '羽毛球' },
      update: {},
      create: {
        name: '羽毛球',
        description: '比赛级羽毛球，飞行稳定',
        image: '/images/categories/shuttles.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: '运动装备' },
      update: {},
      create: {
        name: '运动装备',
        description: '专业运动服装和配件',
        image: '/images/categories/equipment.jpg',
      },
    }),
    prisma.category.upsert({
      where: { name: '配件装备' },
      update: {},
      create: {
        name: '配件装备',
        description: '护具、球包等专业配件',
        image: '/images/categories/accessories.jpg',
      },
    }),
  ])

  console.log('分类创建完成')

  // 创建用户
  const hashedPassword = await bcrypt.hash('password123', 12)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@badmintion.com' },
    update: {},
    create: {
      email: 'admin@badmintion.com',
      name: '管理员',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  const testUser = await prisma.user.upsert({
    where: { email: 'user@badmintion.com' },
    update: {},
    create: {
      email: 'user@badmintion.com',
      name: '测试用户',
      password: hashedPassword,
      role: 'USER',
    },
  })

  console.log('用户创建完成')

  // 创建商品
  const products = await Promise.all([
    prisma.product.upsert({
      where: { sku: 'YONEX-001' },
      update: {},
      create: {
        name: 'YONEX 弓箭11羽毛球拍',
        description: '专业级羽毛球拍，采用先进的碳纤维技术，重量轻，弹性好，适合进攻型打法。',
        price: 1299,
        salePrice: 1099,
        images: ['/images/products/racket-1-1.jpg', '/images/products/racket-1-2.jpg'],
        categoryId: categories[0].id,
        brand: 'YONEX',
        stock: 50,
        sku: 'YONEX-001',
        weight: 85,
        dimensions: '675mm',
        isActive: true,
        isFeatured: true,
      },
    }),
    prisma.product.upsert({
      where: { sku: 'VICTOR-001' },
      update: {},
      create: {
        name: 'Victor 胜利羽毛球拍',
        description: '性价比极高的羽毛球拍，适合初学者和中级玩家，手感舒适，控制性好。',
        price: 899,
        salePrice: null,
        images: ['/images/products/racket-2-1.jpg', '/images/products/racket-2-2.jpg'],
        categoryId: categories[0].id,
        brand: 'Victor',
        stock: 30,
        sku: 'VICTOR-001',
        weight: 88,
        dimensions: '675mm',
        isActive: true,
        isFeatured: false,
      },
    }),
    prisma.product.upsert({
      where: { sku: 'LINING-001' },
      update: {},
      create: {
        name: 'Li-Ning 李宁羽毛球',
        description: '比赛级羽毛球，采用优质鹅毛制作，飞行稳定，耐用性好。',
        price: 89,
        salePrice: 69,
        images: ['/images/products/shuttle-1-1.jpg', '/images/products/shuttle-1-2.jpg'],
        categoryId: categories[1].id,
        brand: 'Li-Ning',
        stock: 200,
        sku: 'LINING-001',
        weight: 5.2,
        dimensions: '标准尺寸',
        isActive: true,
        isFeatured: true,
      },
    }),
    prisma.product.upsert({
      where: { sku: 'ADIDAS-001' },
      update: {},
      create: {
        name: 'Adidas 运动鞋',
        description: '专业羽毛球运动鞋，防滑耐磨，舒适透气，适合长时间运动。',
        price: 599,
        salePrice: null,
        images: ['/images/products/shoe-1-1.jpg', '/images/products/shoe-1-2.jpg'],
        categoryId: categories[2].id,
        brand: 'Adidas',
        stock: 25,
        sku: 'ADIDAS-001',
        weight: 320,
        dimensions: '42-45码',
        isActive: true,
        isFeatured: false,
      },
    }),
  ])

  console.log('商品创建完成')

  // 创建地址
  const address = await prisma.address.upsert({
    where: { id: 'test-address-1' },
    update: {},
    create: {
      id: 'test-address-1',
      userId: testUser.id,
      firstName: '张',
      lastName: '三',
      address1: '北京市朝阳区体育中心路123号',
      city: '北京市',
      state: '朝阳区',
      postalCode: '100020',
      country: '中国',
      phone: '13800138000',
      isDefault: true,
    },
  })

  console.log('地址创建完成')

  console.log('数据库初始化完成！')
  console.log('管理员账户: admin@badmintion.com / password123')
  console.log('测试账户: user@badmintion.com / password123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  }) 