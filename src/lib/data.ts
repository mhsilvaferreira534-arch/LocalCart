import type { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Aura Chair',
    description: 'Ergonomic chair for modern living.',
    longDescription:
      'The Aura Chair combines minimalist design with maximum comfort. Its ergonomic support system is perfect for long hours of work or relaxation. Made with sustainable materials, it\'s a chair that feels good and you can feel good about.',
    price: 349.99,
    imageUrlId: 'chair',
    reviews: [
      {
        id: 'r1',
        author: 'Jane D.',
        rating: 5,
        text: 'Absolutely love this chair! It\'s so comfortable and looks amazing in my office.',
        date: '2023-05-10',
      },
      {
        id: 'r2',
        author: 'John S.',
        rating: 4,
        text: 'Great chair, very supportive. Assembly was a bit tricky, but worth it.',
        date: '2023-06-15',
      },
    ],
  },
  {
    id: '2',
    name: 'Lumo Desk Lamp',
    description: 'Sleek, minimalist desk lamp.',
    longDescription:
      'Illuminate your workspace with the Lumo Desk Lamp. Featuring adjustable brightness and color temperature, this LED lamp provides perfect lighting for any task. Its sleek aluminum body adds a touch of modern elegance to any desk.',
    price: 89.99,
    imageUrlId: 'lamp',
    reviews: [
      {
        id: 'r3',
        author: 'Emily R.',
        rating: 5,
        text: 'The perfect desk lamp. I love the adjustable light settings.',
        date: '2023-07-01',
      },
      {
        id: 'r4',
        author: 'Mike B.',
        rating: 3,
        text: 'It\'s a good lamp, but the base is a little larger than I expected.',
        date: '2023-08-22',
      },
    ],
  },
  {
    id: '3',
    name: 'Nomad Backpack',
    description: 'Your everyday adventure companion.',
    longDescription:
      'The Nomad Backpack is designed for the urban explorer. With a padded laptop compartment, multiple pockets, and a water-resistant exterior, it\'s ready for your daily commute or a weekend getaway. Stylish, durable, and functional.',
    price: 129.99,
    imageUrlId: 'backpack',
    reviews: [
      {
        id: 'r5',
        author: 'Sarah K.',
        rating: 5,
        text: 'This is the best backpack I have ever owned. It fits everything I need and is very comfortable to wear.',
        date: '2023-09-05',
      },
       {
        id: 'r6',
        author: 'David L.',
        rating: 2,
        text: 'The zipper broke after only a month of use. Very disappointed with the quality.',
        date: '2023-09-20',
      },
    ],
  },
  {
    id: '4',
    name: 'Hydro Smart Bottle',
    description: 'Stay hydrated, stay healthy.',
    longDescription:
      'The Hydro Smart Bottle tracks your water intake and glows to remind you to drink. Sync it with our app to set goals and monitor your hydration. It\'s the smartest way to stay hydrated throughout the day.',
    price: 59.99,
    imageUrlId: 'bottle',
    reviews: [
       {
        id: 'r7',
        author: 'Chris P.',
        rating: 4,
        text: 'Cool concept and it definitely helps me drink more water. The app is a bit buggy sometimes.',
        date: '2023-10-11',
      },
    ],
  },
];
