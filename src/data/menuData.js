const opts = (gid, list) =>
  list.map(([label, diet, price]) => ({
    id: `${gid}-${label.toLowerCase().replace(/\s+/g, "-")}`,
    label,
    diet,
    price,
  }));
  // momo variants: full = Veg, Paneer, Chicken & half = Veg, Paneer, Chicken
  const momoOpts = (gid, full, half) =>
  opts(gid, [
    ["Veg Half", "veg", half[0]],
    ["Veg Full", "veg", full[0]],
    ["Paneer Half", "veg", half[1]],
    ["Paneer Full", "veg", full[1]],
    ["Chicken Half", "nonveg", half[2]],
    ["Chicken Full", "nonveg", full[2]],
  ]);

export const menu = [
  // ---------- MOMOS ----------
  { id: "steam", name: "Steam Momos", category: "Momos", style: "Steam", image: "images/steammomo.jpg",
    desc: "Soft, juicy and steamed fresh, served with spicy red chutney.",
    options: momoOpts("steam", [90, 100, 110], [50, 60, 70]) },

  { id: "fried", name: "Fried Momos", category: "Momos", style: "Fried", image: "images/friedmomo.jpg",
    desc: "Golden and crisp outside, juicy inside.",
    options: momoOpts("fried", [100, 110, 120], [55, 65, 75]) },

  { id: "kurkure", name: "Kurkure Momos", category: "Momos", style: "Kurkure", image: "images/kurkure.jpg",
    desc: "Crunchy crumb-coated momos, a Momology favourite.",
    options: momoOpts("kurkure", [130, 130, 140], [70, 80, 90]) },

  { id: "periperi", name: "Peri-Peri Momos", category: "Momos", style: "Peri-Peri", image: "images/periperimomo.jpeg",
    desc: "Tossed in smoky, spicy peri-peri seasoning.",
    options: momoOpts("periperi", [100, 120, 130], [55, 65, 75]) },

  { id: "tikka", name: "Tikka Momos", category: "Momos", style: "Tikka", image: "images/tikkamomo.jpg",
    desc: "Marinated tikka-style momos with a charred, tangy flavour.",
    options: momoOpts("tikka", [110, 130, 140], [70, 80, 90]) },

  { id: "gravy", name: "Gravy Momos", category: "Momos", style: "Gravy", image: "images/gravymomo.jpg", best: true,
    desc: "Momos swimming in our rich, spicy house gravy.",
    options: opts("gravy", [
      ["Paneer Half", "veg", 90],
      ["Paneer Full", "veg", 170],
      ["Chicken Half", "nonveg", 90],
      ["Chicken Full", "nonveg", 170],
    ]) },
  // ---------- CORNDOG ----------
  { id: "corndog", name: "Korean Corndog", category: "Corndog", style: "Corndog", image: "images/corndog.jpg", best: true,
    desc: "Crispy, cheesy and loaded, the street-food star from Korea. Pick Classic or Crunchy.",
    options: opts("corndog", [
      ["Classic Mozorella", "veg", 120],
      ["Crunchy Veg", "veg", 140],
      ["Crunchy Non-Veg", "nonveg", 160],
    ]) },

  // ---------- SIDERS ----------
  { id: "cheeseballs", name: "Cheese Balls", category: "Sides", style: "Sides", image: "images/cheeseballs.jpeg",
    desc: "Crisp outside, molten cheese inside.",
    options: opts("cheeseballs", [["Regular", "veg", 90]]) },

  { id: "springrolls", name: "Spring Rolls", category: "Sides", style: "Sides", image: "images/springrolls.jpeg",
    desc: "Crunchy rolls stuffed with seasoned vegetables.",
    options: opts("springrolls", [["Regular", "veg", 90]]) },

  { id: "fries", name: "Fries", category: "Sides", style: "Fries", image: "images/frenchfries.jpeg", best: true,
    desc: "Hot, crisp fries in your favourite flavour.",
    options: opts("fries", [["Salted", "veg", 70], ["Peri-Peri", "veg", 80], ["Peri-Peri Cheesy", "veg", 110]]) },

  { id: "burger", name: "Mini Burgers", category: "Sides", style: "Burger", image: "images/miniburgers.jpg",
    desc: "Bite-sized burgers, perfect for sharing.",
    options: opts("burger", [["Veg", "veg", 60]]) },

  // ----- BEVERAGES -----
  { id: "colddrinks", name: "Cold Drinks", category: "Beverages", style: "Cold drink", image: "images/beverages.jpg", plain: true,
    desc: "Chilled and fizzy.",
    options: opts("colddrinks", [["Coke", "veg", 20],["Pepsi", "veg", 20], ["Sprite", "veg", 20]]) },

  { id: "mojito", name: "Mojito", category: "Beverages", style: "Mojito", image: "images/mojito.jpeg",
    desc: "Fresh, minty and fizzy. Pick your flavour.",
    options: opts("mojito", [["Virgin Mint", "veg", 60], ["Blue Curacao", "veg", 60], ["Watermelon", "veg", 60]]) }, 
];

export const categories = ["Momos", "Corndog", "Sides", "Beverages"];
export const momoStyles = ["All", ...menu.filter((g) => g.category === "Momos").map((g) => g.style)];

export const combos = [
  { id: 901, name: "Veg Platter", image: "images/platter.jpg", diet: "veg", price: 200, items: ["2 pieces of each flavoured Momo", "Total 12 pieces"] },
  { id: 902, name: "Gravy Momos", image: "images/gravymomo2.jpeg", diet: "nonveg", price: 170, best: true, items: ["8 pieces","Chicken fried Gravy Momos" ] },
  { id: 903, name: "Momo Combo", image: "images/momocombo.jpeg", diet: "veg", price: 179, items: ["8 Momos of your choice", "Fries", "Sprite"] },
];