import { CoffeeBean, Brew, Matcha, MatchaPrep } from '../models/types';

export const coffeeBeans: CoffeeBean[] = [
  {
    id: '1',
    name: 'Yirgacheffe',
    roaster: 'The Barn',
    origin: 'Ethiopia',
    variety: 'Heirloom',
    processing: 'Washed',
    roastDate: new Date('2024-07-01'),
    officialTastingNotes: ['Jasmine', 'Lemon', 'Bergamot'],
    purchaseDate: new Date('2024-07-10'),
    purchaseLocation: 'The Barn, Berlin',
    price: 20,
    amount: 250,
  },
  {
    id: '2',
    name: 'Elida Estate',
    roaster: 'Gardelli',
    origin: 'Panama',
    variety: 'Geisha',
    processing: 'Natural',
    roastDate: new Date('2024-06-20'),
    officialTastingNotes: ['Floral', 'Peach', 'Honey'],
    purchaseDate: new Date('2024-07-05'),
    purchaseLocation: 'Online',
    price: 45,
    amount: 150,
  },
];

export const brews: Brew[] = [
  {
    id: '101',
    date: new Date(),
    beanId: '1',
    method: 'V60',
    grindSize: 'Medium-Fine',
    coffeeWeight: 18,
    waterWeight: 300,
    brewTime: 180,
    waterTemperature: 94,
    rating: 5,
    personalTastingNotes: ['Very juicy', 'Clean finish'],
    notes: 'First time trying this bean, amazing!',
  },
];

export const matchas: Matcha[] = [
    {
        id: 'm1',
        name: 'Ceremonial Grade',
        brand: 'Ippodo',
        origin: 'Uji, Japan',
        cultivar: 'Okumidori',
        purchaseDate: new Date('2024-07-01'),
        notes: 'Vibrant green color, smooth and rich umami flavor.'
    }
];

export const matchaPreps: MatchaPrep[] = [
    {
        id: 'mp1',
        matchaId: 'm1',
        type: 'Usucha',
        matchaWeight: 2,
        waterWeight: 70,
        waterTemperature: 80,
        rating: 5,
        tastingNotes: ['Umami', 'Sweet', 'Creamy'],
        date: new Date()
    }
];
