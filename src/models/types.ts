export interface CoffeeBean {
  id: string;
  name: string;
  roaster: string;
  origin: string;
  variety: string;
  processing: string;
  roastDate: Date;
  officialTastingNotes: string[];
  purchaseDate: Date;
  purchaseLocation: string;
  price: number;
  amount: number; // in grams
  photoUrl?: string;
}

export interface Brew {
  id: string;
  date: Date;
  beanId: string; // reference to a CoffeeBean
  method: string; // e.g., 'V60', 'AeroPress'
  grindSize: string;
  coffeeWeight: number;
  waterWeight: number;
  brewTime: number; // in seconds
  waterTemperature: number; // in Celsius
  rating: number; // 1-5
  personalTastingNotes: string[];
  notes: string;
}

export interface Matcha {
  id: string;
  name: string;
  brand: string;
  origin: string;
  cultivar: string;
  purchaseDate: Date;
  notes: string;
}

export interface MatchaPrep {
  id:string;
  matchaId: string;
  type: 'Usucha' | 'Koicha';
  matchaWeight: number;
  waterWeight: number;
  waterTemperature: number;
  rating: number;
  tastingNotes: string[];
  date: Date;
}
