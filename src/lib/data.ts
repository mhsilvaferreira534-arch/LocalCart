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
    category: 'Office',
    stock: 15,
    seller: {
      id: 'seller1',
      name: 'Carlos F.',
      rating: 4.8,
      reviewCount: 210,
      avatarUrl: 'https://i.ibb.co/L1LQtBm/pexels-justin-shaifer-1222271.jpg'
    },
    reviews: [
      {
        id: 'r1',
        author: 'Jane D.',
        rating: 5,
        text: 'Absolutely love this chair! It\'s so comfortable and looks amazing in my office.',
        date: '2023-05-10',
        avatarUrl: 'https://i.ibb.co/yN05M9k/pexels-anastasia-shuraeva-5704720.jpg'
      },
      {
        id: 'r2',
        author: 'John S.',
        rating: 4,
        text: 'Great chair, very supportive. Assembly was a bit tricky, but worth it.',
        date: '2023-06-15',
        avatarUrl: 'https://i.ibb.co/3fdSn82/pexels-andrea-piacquadio-774909.jpg'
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
    category: 'Office',
    stock: 30,
    seller: {
      id: 'seller2',
      name: 'Ana P.',
      rating: 4.5,
      reviewCount: 150,
      avatarUrl: 'https://i.ibb.co/3fdSn82/pexels-andrea-piacquadio-774909.jpg'
    },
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
    longDescription: 'A Mochila Nomad é a sua companheira definitiva para a exploração urbana e aventuras ao ar livre. Projetada para ser versátil e resistente, ela combina um design moderno com funcionalidade excepcional. O fecho superior enrolável (roll-top) com fivelas de alta resistência permite expandir a capacidade conforme a sua necessidade, garantindo que seus pertences fiquem seguros e protegidos. Construída com lona de alta densidade resistente à água, esta mochila foi feita para durar. No interior, um compartimento acolchoado protege laptops de até 15 polegadas, enquanto múltiplos bolsos organizadores mantêm seus itens essenciais em ordem. O bolso lateral expansível é perfeito para garrafas de água ou um guarda-chuva. Com alças de ombro acolchoadas e ajustáveis e um painel traseiro respirável, a Nomad oferece conforto durante todo o dia, seja no seu trajeto para o trabalho ou em uma trilha de fim de semana.\n\nEspecificações Técnicas:\nCapacidade: 25 Litros.\nMaterial Principal: Lona de algodão de alta densidade com tratamento impermeável.\nDimensões: 45cm (A) x 30cm (L) x 15cm (P).\nPeso: Aprox. 850g.\nCompartimento para Laptop: Acolchoado, compatível com dispositivos de até 15 polegadas.\nFechos: Fivelas de liberação rápida em metal e zíperes YKK® de alta durabilidade.',
    price: 129.99,
    imageUrlId: 'backpack',
    category: 'Accessories',
    stock: 25,
    seller: {
      id: 'seller3',
      name: 'Thiago M.',
      rating: 4.7,
      reviewCount: 320,
      avatarUrl: 'https://i.ibb.co/L1LQtBm/pexels-justin-shaifer-1222271.jpg'
    },
    reviews: [
      {
        id: 'r5',
        author: 'Sarah K.',
        rating: 5,
        text: 'This is the best backpack I have ever owned. It fits everything I need and is very comfortable to wear.',
        date: '2023-09-05',
        avatarUrl: 'https://i.ibb.co/yN05M9k/pexels-anastasia-shuraeva-5704720.jpg'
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
    category: 'Accessories',
    stock: 50,
    seller: {
      id: 'seller4',
      name: 'Juliana R.',
      rating: 4.3,
      reviewCount: 95,
      avatarUrl: 'https://i.ibb.co/yN05M9k/pexels-anastasia-shuraeva-5704720.jpg'
    },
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
  {
    id: '5',
    name: 'Zenith Smartwatch',
    description: 'Track your fitness, stay connected.',
    longDescription:
      'The Zenith Smartwatch is the ultimate wearable for a connected life. Track your workouts, monitor your heart rate, receive notifications, and more, all from your wrist. With a vibrant display and a week-long battery life, it keeps up with your busy lifestyle.',
    price: 249.99,
    imageUrlId: 'smartwatch',
    category: 'Electronics',
    stock: 18,
    seller: {
      id: 'seller5',
      name: 'Rafael S.',
      rating: 4.9,
      reviewCount: 540,
    },
    reviews: [
      {
        id: 'r8',
        author: 'Alex G.',
        rating: 5,
        text: 'This smartwatch is incredible! The battery life is amazing and it tracks my runs perfectly.',
        date: '2023-11-01',
      },
    ],
  },
  {
    id: '6',
    name: 'Echo Wireless Speaker',
    description: 'Rich sound that fills any room.',
    longDescription:
      'The Echo Wireless Speaker delivers immersive, 360° audio in a compact package. Connect via Bluetooth and enjoy crisp highs and deep bass for hours on end. Its portable design means you can take the party anywhere.',
    price: 149.99,
    imageUrlId: 'speaker',
    category: 'Electronics',
    stock: 40,
    seller: {
      id: 'seller6',
      name: 'Beatriz L.',
      rating: 4.7,
      reviewCount: 410,
    },
    reviews: [
      {
        id: 'r10',
        author: 'Jessica W.',
        rating: 5,
        text: 'The sound quality is fantastic for its size. Fills my entire living room.',
        date: '2023-12-01',
      },
      {
        id: 'r11',
        author: 'Tom H.',
        rating: 4,
        text: 'Great speaker. Connects easily and the battery lasts a long time. Bass could be a little stronger.',
        date: '2023-12-05',
      },
    ],
  },
  {
    id: '7',
    name: 'Terra Coffee Mug',
    description: 'The perfect mug for your morning ritual.',
    longDescription:
      'Start your day right with the Terra Coffee Mug. Crafted from high-quality ceramic with a comfortable grip and a modern matte finish, it keeps your coffee hot and your hands comfortable. A simple, elegant design for your daily brew.',
    price: 24.99,
    imageUrlId: 'mug',
    category: 'Home',
    stock: 100,
    seller: {
      id: 'seller7',
      name: 'Fernanda C.',
      rating: 4.9,
      reviewCount: 880,
    },
    reviews: [
       {
        id: 'r9',
        author: 'Linda H.',
        rating: 5,
        text: 'I love this mug. It has a great feel and keeps my coffee warm for a long time. Simple and beautiful.',
        date: '2023-11-15',
      },
    ],
  },
  {
    id: '8',
    name: 'Solstice Desk Plant',
    description: 'Bring a touch of nature indoors.',
    longDescription:
      'Brighten up your workspace with the Solstice Desk Plant. This low-maintenance succulent comes in a stylish ceramic pot, adding a splash of green to your desk or shelf. It\'s the perfect way to bring a bit of nature into your home or office.',
    price: 34.99,
    imageUrlId: 'plant',
    category: 'Office',
    stock: 0,
    seller: {
      id: 'seller8',
      name: 'Lucas A.',
      rating: 4.8,
      reviewCount: 250,
    },
    reviews: [
      {
        id: 'r12',
        author: 'Karen O.',
        rating: 5,
        text: 'Adds such a nice touch to my desk. It is very easy to take care of.',
        date: '2023-11-20',
      },
    ],
  },
  {
    id: '9',
    name: 'Apex Gaming Mouse',
    description: 'Precision and speed for the win.',
    longDescription: 'Gain a competitive edge with the Apex Gaming Mouse. Featuring a high-precision sensor, customizable RGB lighting, and programmable buttons, it\'s engineered for peak performance and comfort during long gaming sessions.',
    price: 79.99,
    imageUrlId: 'mouse',
    category: 'Electronics',
    stock: 60,
    seller: {
      id: 'seller9',
      name: 'Guilherme V.',
      rating: 4.6,
      reviewCount: 190,
    },
    reviews: [
       {
        id: 'r13',
        author: 'Daniel R.',
        rating: 5,
        text: 'Best gaming mouse I have ever used. Super responsive and comfortable.',
        date: '2023-10-25',
      },
    ],
  },
  {
    id: '10',
    name: 'Driftwood Scented Candle',
    description: 'Relaxing and calming aroma.',
    longDescription: 'Unwind with the soothing scent of our Driftwood Scented Candle. Made with natural soy wax and essential oils, it evokes the calming essence of a seaside escape. Perfect for creating a tranquil atmosphere in any room.',
    price: 29.99,
    imageUrlId: 'candle',
    category: 'Home',
    stock: 80,
    seller: {
      id: 'seller10',
      name: 'Mariana G.',
      rating: 4.4,
      reviewCount: 120,
    },
    reviews: [
      {
        id: 'r14',
        author: 'Olivia M.',
        rating: 4,
        text: 'Smells amazing, very relaxing scent. I wish it burned a little longer.',
        date: '2023-09-30',
      }
    ],
  },
  {
    id: '11',
    name: 'Stellar Notebook Set',
    description: 'Three sleek notebooks for your ideas.',
    longDescription: 'Capture your thoughts and inspiration in the Stellar Notebook Set. This set of three notebooks features high-quality paper and minimalist covers. They are perfect for journaling, note-taking, or sketching on the go.',
    price: 22.99,
    imageUrlId: 'notebooks',
    category: 'Office',
    stock: 120,
    seller: {
      id: 'seller2',
      name: 'Ana P.',
      rating: 4.5,
      reviewCount: 150,
    },
    reviews: [
      {
        id: 'r15',
        author: 'Ben C.',
        rating: 5,
        text: 'High quality paper and I love the minimal design. Perfect for my meeting notes.',
        date: '2023-08-15',
      },
    ],
  },
  {
    id: '12',
    name: 'Canvas Tote Bag',
    description: 'Stylish, durable, and versatile.',
    longDescription: 'Our Canvas Tote Bag is the perfect blend of style and function. Made from heavy-duty canvas, it\'s spacious enough for your daily essentials, from groceries to a laptop. An eco-friendly choice for everyday use.',
    price: 45.00,
    imageUrlId: 'tote',
    category: 'Accessories',
    stock: 90,
    seller: {
      id: 'seller3',
      name: 'Thiago M.',
      rating: 4.7,
      reviewCount: 320,
    },
    reviews: [
      {
        id: 'r16',
        author: 'Grace P.',
        rating: 5,
        text: 'My new favorite bag. It is super sturdy and holds a surprising amount of stuff.',
        date: '2023-07-28',
      },
    ],
  },
  {
    id: '13',
    name: 'Artisanal Bread',
    description: 'Freshly baked sourdough bread.',
    longDescription: 'Enjoy the crusty exterior and soft, chewy interior of our artisanal sourdough bread. Made daily with natural yeast and locally sourced flour. Perfect for sandwiches, toast, or enjoying on its own.',
    price: 8.50,
    imageUrlId: 'bread',
    category: 'Bakery',
    stock: 20,
    seller: {
      id: 'seller7',
      name: 'Fernanda C.',
      rating: 4.9,
      reviewCount: 880,
    },
    reviews: [
      {
        id: 'r17',
        author: 'Roberto F.',
        rating: 5,
        text: 'The best bread in town, hands down. Always fresh and delicious.',
        date: '2024-01-10',
      },
    ],
  },
  {
    id: '14',
    name: 'Chocolate Cake',
    description: 'Rich and decadent chocolate cake.',
    longDescription: 'Indulge in our rich chocolate cake, made with the finest cocoa and a silky smooth ganache. Each slice is a perfect balance of moist cake and creamy frosting. Ideal for celebrations or a special treat.',
    price: 35.00,
    imageUrlId: 'cake',
    category: 'Bakery',
    stock: 10,
    seller: {
      id: 'seller7',
      name: 'Fernanda C.',
      rating: 4.9,
      reviewCount: 880,
    },
    reviews: [
       {
        id: 'r18',
        author: 'Laura M.',
        rating: 5,
        text: 'This cake is heavenly! So rich and not too sweet. My family loved it.',
        date: '2024-01-12',
      },
    ],
  }
];
