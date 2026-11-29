export type Product = {
  id: string;
  categoryId: string; // must match a Category id in categories.ts
  name: string;
  price: number; // plain number in rupees; the ₹ sign is added in the UI
  quantity: string; // pack size, e.g. "Pack of 12"
  image: string;
};

const img = (photoId: string) => `https://images.unsplash.com/photo-${photoId}?w=400&q=70`;

export const products: Product[] = [
  // Stationery
  {
    id: 'p1',
    categoryId: 'stationery',
    name: 'Colour Pencils for Lab Diagrams',
    price: 120,
    quantity: 'Pack of 12',
    image: img('1513542789411-b6a5d4f31634'),
  },
  {
    id: 'p2',
    categoryId: 'stationery',
    name: 'Spiral Lecture Notebook, Ruled',
    price: 85,
    quantity: 'A4 · 200 pages',
    image: img('1531346878377-a5be20888e57'),
  },
  {
    id: 'p3',
    categoryId: 'stationery',
    name: 'Fountain Pen & Exam Journal Combo',
    price: 249,
    quantity: '1 pen + 1 journal',
    image: img('1517842645767-c639042777db'),
  },

  // Late-night snacks
  {
    id: 'p4',
    categoryId: 'snacks',
    name: 'Exam Week Chips Multipack',
    price: 199,
    quantity: '6 × 52 g',
    image: img('1566478989037-eec170784d0b'),
  },
  {
    id: 'p5',
    categoryId: 'snacks',
    name: 'Masala Potato Chips',
    price: 40,
    quantity: '90 g',
    image: img('1599490659213-e2b9527bd087'),
  },
  {
    id: 'p6',
    categoryId: 'snacks',
    name: 'Chocolate Fudge Brownie Bites',
    price: 150,
    quantity: 'Box of 8',
    image: img('1606312619070-d48b4c652a52'),
  },

  // Study gear
  {
    id: 'p7',
    categoryId: 'study-gear',
    name: 'Library-Quiet Study Headphones',
    price: 1499,
    quantity: '1 unit',
    image: img('1505740420928-5e560c06d30e'),
  },
  {
    id: 'p8',
    categoryId: 'study-gear',
    name: 'Laptop Backpack with Bottle Pocket',
    price: 999,
    quantity: '1 unit · 25 L',
    image: img('1553062407-98eeb64c6a62'),
  },
  {
    id: 'p9',
    categoryId: 'study-gear',
    name: 'Slim Wireless Keyboard',
    price: 1199,
    quantity: '1 unit',
    image: img('1587829741301-dc798b83add3'),
  },

  // Bottles & mugs
  {
    id: 'p10',
    categoryId: 'bottles',
    name: 'Insulated Steel Flask',
    price: 549,
    quantity: '750 ml',
    image: img('1602143407151-7111542de6e8'),
  },
  {
    id: 'p11',
    categoryId: 'bottles',
    name: 'Refill Station Water Bottle',
    price: 99,
    quantity: '1 L',
    image: img('1523362628745-0c100150b504'),
  },
  {
    id: 'p12',
    categoryId: 'bottles',
    name: 'Ceramic Chai Mug',
    price: 179,
    quantity: '350 ml',
    image: img('1544787219-7f47ccb76574'),
  },

  // Hostel room essentials
  {
    id: 'p13',
    categoryId: 'room-essentials',
    name: 'LED Desk Lamp with Warm Light',
    price: 699,
    quantity: '1 unit',
    image: img('1507473885765-e6ed057f782c'),
  },
  {
    id: 'p14',
    categoryId: 'room-essentials',
    name: 'Silent Wall Clock',
    price: 349,
    quantity: '1 unit · 25 cm',
    image: img('1563861826100-9cb868fdbe1c'),
  },
];
