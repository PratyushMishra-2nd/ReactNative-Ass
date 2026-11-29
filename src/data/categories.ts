export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400&q=70',
  },
  {
    id: 'snacks',
    name: 'Late-night Snacks',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=70',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=70',
  },
  {
    id: 'bottles',
    name: 'Bottles & Mugs',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=70',
  },
  {
    id: 'room-essentials',
    name: 'Hostel Room Essentials',
    image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?w=400&q=70',
  },
  {
    // Valid category with no products yet (tests the FlatList empty state).
    id: 'campus-merch',
    name: 'Campus Merch',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&q=70',
  },
];
