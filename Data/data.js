const productData = [
  // --- MEN'S COLLECTION (1-12) ---
  {
    Id: 1,
    Name: "Nike Air Jordan 1 Retro High OG",
    Brand: "Nike",
    Gender: "Men",
    Category: "Basketball",
    Image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    price: "180",
  },
  {
    Id: 2,
    Name: "Nike Air Force 1 '07 White",
    Brand: "Nike",
    Gender: "Men",
    Category: "Classics",
    Image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    price: "115",
  },
  {
    Id: 3,
    Name: "Adidas Samba OG",
    Brand: "Adidas",
    Gender: "Men",
    Category: "Terrace",
    Image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    price: "100",
  },
  {
    Id: 4,
    Name: "New Balance 550 White Green",
    Brand: "New Balance",
    Gender: "Men",
    Category: "Retro Basketball",
    Image:
      "https://images.unsplash.com/photo-1551107699-7f66a839da49?auto=format&fit=crop&w=800&q=80",
    price: "110",
  },
  {
    Id: 5,
    Name: "Puma Suede Classic XXI",
    Brand: "Puma",
    Gender: "Men",
    Category: "Classics",
    Image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80",
    price: "75",
  },
  {
    Id: 6,
    Name: "Vans Old Skool Core Classics",
    Brand: "Vans",
    Gender: "Men",
    Category: "Skate",
    Image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    price: "70",
  },
  {
    Id: 7,
    Name: "Converse Chuck 70 Vintage Canvas",
    Brand: "Converse",
    Gender: "Men",
    Category: "Heritage",
    Image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
    price: "90",
  },
  {
    Id: 8,
    Name: "Asics Gel-Kayano 14 Silver",
    Brand: "Asics",
    Gender: "Men",
    Category: "Running",
    Image:
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    price: "150",
  },
  {
    Id: 9,
    Name: "Reebok Club C 85 Vintage",
    Brand: "Reebok",
    Gender: "Men",
    Category: "Tennis",
    Image:
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    price: "85",
  },
  {
    Id: 10,
    Name: "Salomon XT-6 Gore-Tex",
    Brand: "Salomon",
    Gender: "Men",
    Category: "Trail Running",
    Image:
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
    price: "200",
  },
  {
    Id: 11,
    Name: "On Cloud 5 All Black",
    Brand: "On Running",
    Gender: "Men",
    Category: "Performance",
    Image:
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=800&q=80",
    price: "140",
  },
  {
    Id: 12,
    Name: "Hoka Clifton 9 Road Runner",
    Brand: "Hoka",
    Gender: "Men",
    Category: "Running",
    Image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80",
    price: "145",
  },

  // --- WOMEN'S COLLECTION (13-24) ---
  {
    Id: 13,
    Name: "Nike Dunk Low Panda",
    Brand: "Nike",
    Gender: "Women",
    Category: "Lifestyle",
    Image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    price: "115",
  },
  {
    Id: 14,
    Name: "Adidas Gazelle Bold Platform",
    Brand: "Adidas",
    Gender: "Women",
    Category: "Platform",
    Image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    price: "120",
  },
  {
    Id: 15,
    Name: "New Balance 327 Sea Salt",
    Brand: "New Balance",
    Gender: "Women",
    Category: "Retro Lifestyle",
    Image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    price: "100",
  },
  {
    Id: 16,
    Name: "Nike Air Max 90 Infrared",
    Brand: "Nike",
    Gender: "Women",
    Category: "Running",
    Image:
      "https://images.unsplash.com/photo-1551107699-7f66a839da49?auto=format&fit=crop&w=800&q=80",
    price: "130",
  },
  {
    Id: 17,
    Name: "Puma Mayze Suede Platform",
    Brand: "Puma",
    Gender: "Women",
    Category: "Platform",
    Image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80",
    price: "90",
  },
  {
    Id: 18,
    Name: "Veja Campo Extra-White",
    Brand: "Veja",
    Gender: "Women",
    Category: "Sustainable",
    Image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    price: "175",
  },
  {
    Id: 19,
    Name: "Birkenstock Boston Suede Clog",
    Brand: "Birkenstock",
    Gender: "Women",
    Category: "Casual",
    Image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
    price: "160",
  },
  {
    Id: 20,
    Name: "New Balance 9060 Rain Cloud",
    Brand: "New Balance",
    Gender: "Women",
    Category: "Futuristic Lifestyle",
    Image:
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    price: "150",
  },
  {
    Id: 21,
    Name: "Nike Blazer Mid '77 Vintage",
    Brand: "Nike",
    Gender: "Women",
    Category: "Basketball",
    Image:
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    price: "105",
  },
  {
    Id: 22,
    Name: "Adidas Superstar Bold",
    Brand: "Adidas",
    Gender: "Women",
    Category: "Classics",
    Image:
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
    price: "110",
  },
  {
    Id: 23,
    Name: "Converse Run Star Hike High Top",
    Brand: "Converse",
    Gender: "Women",
    Category: "Platform",
    Image:
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=800&q=80",
    price: "115",
  },
  {
    Id: 24,
    Name: "Jordan 1 Mid Barely Rose",
    Brand: "Jordan",
    Gender: "Women",
    Category: "Lifestyle",
    Image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80",
    price: "135",
  },

  // --- KIDS' COLLECTION (25-36) ---
  {
    Id: 25,
    Name: "Nike Air Max Tiny 90 (Kids)",
    Brand: "Nike",
    Gender: "Kids",
    Category: "Casual",
    Image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    price: "65",
  },
  {
    Id: 26,
    Name: "Adidas Stan Smith Elastic (Kids)",
    Brand: "Adidas",
    Gender: "Kids",
    Category: "Classics",
    Image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    price: "55",
  },
  {
    Id: 27,
    Name: "Jordan 1 Mid SE Speed Yellow (Kids)",
    Brand: "Jordan",
    Gender: "Kids",
    Category: "Basketball",
    Image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    price: "80",
  },
  {
    Id: 28,
    Name: "Vans Slip-On Checkerboard (Kids)",
    Brand: "Vans",
    Gender: "Kids",
    Category: "Skate",
    Image:
      "https://images.unsplash.com/photo-1551107699-7f66a839da49?auto=format&fit=crop&w=800&q=80",
    price: "45",
  },
  {
    Id: 29,
    Name: "Converse Chuck Taylor All Star High (Kids)",
    Brand: "Converse",
    Gender: "Kids",
    Category: "Heritage",
    Image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80",
    price: "40",
  },
  {
    Id: 30,
    Name: "Puma Suede V PS Strap (Kids)",
    Brand: "Puma",
    Gender: "Kids",
    Category: "Classics",
    Image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    price: "50",
  },
  {
    Id: 31,
    Name: "New Balance 574 Core Grey (Kids)",
    Brand: "New Balance",
    Gender: "Kids",
    Category: "Lifestyle",
    Image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
    price: "60",
  },
  {
    Id: 32,
    Name: "Crocs Classic Clog Ocean Blue (Kids)",
    Brand: "Crocs",
    Gender: "Kids",
    Category: "Clogs",
    Image:
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    price: "35",
  },
  {
    Id: 33,
    Name: "Under Armour Assert 9 Running (Kids)",
    Brand: "Under Armour",
    Gender: "Kids",
    Category: "Sports",
    Image:
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    price: "55",
  },
  {
    Id: 34,
    Name: "Reebok Weebok Flex Runner (Kids)",
    Brand: "Reebok",
    Gender: "Kids",
    Category: "Playwear",
    Image:
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
    price: "45",
  },
  {
    Id: 35,
    Name: "Nike Revolution 6 Next Nature (Kids)",
    Brand: "Nike",
    Gender: "Kids",
    Category: "Activewear",
    Image:
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=800&q=80",
    price: "50",
  },
  {
    Id: 36,
    Name: "Adidas Tensaur Sport Training (Kids)",
    Brand: "Adidas",
    Gender: "Kids",
    Category: "Running",
    Image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80",
    price: "48",
  },

  // --- COLLABORATIONS & SPECIAL EDITIONS (37-48) ---
  {
    Id: 37,
    Name: "Travis Scott x Air Jordan 1 Low Reverse Mocha",
    Brand: "Nike / Jordan",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    price: "1200",
  },
  {
    Id: 38,
    Name: "Off-White x Nike Dunk Low Lot 01",
    Brand: "Nike / Off-White",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    price: "850",
  },
  {
    Id: 39,
    Name: "Bad Bunny x Adidas Campus Light Wild Moss",
    Brand: "Adidas / Bad Bunny",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    price: "280",
  },
  {
    Id: 40,
    Name: "Tiffany & Co. x Nike Air Force 1 1837",
    Brand: "Nike / Tiffany",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1551107699-7f66a839da49?auto=format&fit=crop&w=800&q=80",
    price: "1100",
  },
  {
    Id: 41,
    Name: "Jacquemus x Nike Air Humara LX",
    Brand: "Nike / Jacquemus",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80",
    price: "320",
  },
  {
    Id: 42,
    Name: "A Ma Maniére x Air Jordan 3 Raised By Women",
    Brand: "Jordan / A Ma Maniére",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    price: "650",
  },
  {
    Id: 43,
    Name: "Supreme x Nike Air Force 1 Low",
    Brand: "Nike / Supreme",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
    price: "210",
  },
  {
    Id: 44,
    Name: "Kith x New Balance 990v3 Genesis",
    Brand: "New Balance / Kith",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
    price: "340",
  },
  {
    Id: 45,
    Name: "Sacai x Nike VaporWaffle Tour Yellow",
    Brand: "Nike / Sacai",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    price: "490",
  },
  {
    Id: 46,
    Name: "Comme des Garçons x Nike LD-1000",
    Brand: "Nike / CDG",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
    price: "310",
  },
  {
    Id: 47,
    Name: "MM6 Maison Margiela x Salomon Cross Low",
    Brand: "Salomon / MM6",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=800&q=80",
    price: "360",
  },
  {
    Id: 48,
    Name: "Union LA x Air Jordan 1 Retro High Storm Blue",
    Brand: "Jordan / Union LA",
    Gender: "Unisex",
    Category: "Collaboration",
    Image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80",
    price: "1850",
  },
];

const availableSizes = [39, 40, 41, 42, 43];

export const products = productData.map((product) => ({
  ...product,
  price: Number(product.price),
  variants: availableSizes.map((size) => ({ size, stock: 5 })),
}));
