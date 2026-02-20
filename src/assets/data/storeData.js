// src/assets/data/storeData.js

// ✅ IMPORT IMAGES (1.jpg → 4.jpg)
import catPubg from "../games/1.jpg";
import catPrime from "../games/2.jpg";
import catGrowth from "../games/3.jpg";
import catKorean from "../games/4.jpg";

// ✅ NEW IMPORTS
import catFreeFire from "../games/freefire.jpg";
import catEfootball from "../games/efootball.jpg";

export const categories = [
  {
    id: "pubg-mobile",
    title: "PUBG Mobile",
    badge: "PUBG Mobile",
    cardImg: catPubg,
    heroImg: catPubg,
    official: true,
    requiresPlayerId: true,
    products: [
      { id: "pubg-60", title: "60 UC GLOBAL", price: 1.5 },
      { id: "pubg-120", title: "120 UC GLOBAL", price: 2.7 },
      { id: "pubg-180", title: "180 UC GLOBAL", price: 3.5 },
      { id: "pubg-325", title: "325 UC GLOBAL", price: 5.5 },
      { id: "pubg-385", title: "385 UC GLOBAL", price: 6.25 },
      { id: "pubg-660", title: "660 UC GLOBAL", price: 10.25 },
      { id: "pubg-720", title: "720 UC GLOBAL", price: 10.5 },
      { id: "pubg-985", title: "985 UC GLOBAL", price: 15.6 },
      { id: "pubg-1045", title: "1045 UC GLOBAL", price: 16.5 },
      { id: "pubg-1320", title: "1320 UC GLOBAL", price: 20.0 },
      { id: "pubg-1800", title: "1800 UC GLOBAL", price: 25.0 },
      { id: "pubg-3850", title: "3850 UC GLOBAL", price: 47.0 },
    ],
  },

  // ✅ FREE FIRE ADDED
  {
    id: "free-fire",
    title: "Free Fire",
    badge: "Free Fire",
    cardImg: catFreeFire,
    heroImg: catFreeFire,
    official: true,
    requiresPlayerId: true,
    products: [
      { id: "ff-100", title: "100 Diamonds", price: 1.2 },
      { id: "ff-210", title: "210 Diamonds", price: 2.3 },
      { id: "ff-530", title: "530 Diamonds", price: 5.5 },
      { id: "ff-1080", title: "1080 Diamonds", price: 10.8 },
      { id: "ff-2200", title: "2200 Diamonds", price: 21.5 },
    ],
  },

  // ✅ EFOOTBALL ADDED
  {
    id: "efootball",
    title: "eFootball",
    badge: "eFootball",
    cardImg: catEfootball,
    heroImg: catEfootball,
    official: true,
    requiresPlayerId: true,
    products: [
      { id: "ef-100", title: "100 Coins", price: 0.99 },
      { id: "ef-300", title: "300 Coins", price: 2.99 },
      { id: "ef-550", title: "550 Coins", price: 4.99 },
      { id: "ef-1040", title: "1040 Coins", price: 9.99 },
      { id: "ef-2130", title: "2130 Coins", price: 19.99 },
    ],
  },

  {
    id: "prime-plus",
    title: "Prime & Prime Plus",
    badge: "Prime & Prime Plus",
    cardImg: catPrime,
    heroImg: catPrime,
    official: true,
    requiresPlayerId: false,
    products: [
      { id: "prime-1m", title: "Prime (1 month)", price: 1.5 },
      { id: "prime-3m", title: "Prime (3 months)", price: 3.45 },
    ],
  },

  {
    id: "growth-pack",
    title: "Growth Pack",
    badge: "Growth Pack",
    cardImg: catGrowth,
    heroImg: catGrowth,
    official: true,
    requiresPlayerId: false,
    products: [
      { id: "growth-1", title: "First Purchase Pack", price: 1.4 },
      {
        id: "growth-2",
        title: "Upgradeable Firearm Materials Pack",
        price: 3.5,
      },
    ],
  },

  {
    id: "pubg-korean",
    title: "PUBG Korean",
    badge: "PUBG Korean",
    cardImg: catKorean,
    heroImg: catKorean,
    official: true,
    requiresPlayerId: true,
    products: [
      { id: "kr-60", title: "60 UC", price: 1.5 },
      { id: "kr-190", title: "190 UC", price: 3.9 },
    ],
  },
];

// helper
export function getCategoryById(id) {
  return categories.find((c) => c.id === id);
}