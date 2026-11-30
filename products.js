// Catalogue ODD — pour ajouter un article, copier un bloc et changer les valeurs.
// Les prix sont en cents : 17999 = 179,99 $. « compareAt » = ancien prix barré (facultatif).
// « available: false » = en rupture de stock.

const CATEGORIES = [
  { id: "tout", label: "Toutes les collections" },
  { id: "snowpants", label: "Snowpants" },
  { id: "jacket", label: "Jacket" },
  { id: "hoodies", label: "Hoodies" },
  { id: "jeans", label: "Jeans" },
  { id: "beanies", label: "Beanies" },
  { id: "belts", label: "Belts" },
];

// Couleurs proposées dans le filtre (seules celles utilisées par un article s'affichent).
const COLORS = {
  Beige: "#e8dab2",
  Blanc: "#ffffff",
  "Brun clair": "#b07822",
  Marine: "#22228a",
  Marron: "#8f5a3a",
  Multicolore: "conic-gradient(#e4472f, #f2c230, #3bb273, #2f6fe4, #9b4fc6, #e4472f)",
  Noir: "#000000",
  Violet: "#9b4fc6",
};

// Ordre d'affichage des grandeurs dans le filtre.
const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "2XL", "XXXL", "3XL", "Unique"];

const PRODUCTS = [
  {
    id: "snowpants-v2",
    name: "ODD SNOWPANTS V2 (black)",
    category: "snowpants",
    color: "Noir",
    price: 17999,
    compareAt: 19999,
    sizes: ["S", "M", "L", "XL"],
    available: true,
    front: "images/pantalon-avant.jpg",
    back: "images/pantalon-arriere.jpg",
  },
  {
    id: "snowpants-v2-light-brown",
    name: "ODD SNOWPANTS V2 (light brown)",
    category: "snowpants",
    color: "Brun clair",
    price: 17999,
    compareAt: 19999,
    sizes: ["S", "M", "L", "XL"],
    available: true,
    front: "images/snowpants-brun-avant.jpg",
    back: "images/snowpants-brun-arriere.jpg",
  },
  {
    id: "jacket-v2",
    name: "ODD JACKET V2 (black)",
    category: "jacket",
    color: "Noir",
    price: 15999,
    compareAt: 18999,
    sizes: ["S", "M", "L", "XL"],
    available: true,
    front: "images/veste-avant.jpg",
    back: "images/veste-arriere.jpg",
  },
  {
    id: "hoodie-staysodd",
    name: "“staysodd” ODD hoodie (black)",
    category: "hoodies",
    color: "Noir",
    price: 9999,
    compareAt: 11999,
    sizes: ["S", "M", "L", "XL"],
    available: true,
    front: "images/hoodie-staysodd-avant.jpg",
    back: "images/hoodie-staysodd-arriere.jpg",
  },
  {
    id: "tactical-belt",
    name: "“staysodd” tactical belts (black)",
    category: "belts",
    color: "Noir",
    price: 4499,
    compareAt: 5999,
    sizes: ["Unique"],
    available: true,
    front: "images/ceinture-staysodd-portee.jpg",
    back: "images/ceinture-staysodd-roulee.jpg",
  },
];
