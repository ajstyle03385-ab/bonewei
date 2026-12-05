// Bonwei menu — single source of truth for the website.
// Prices are in PKR. Item `slug` matches the photo file in src/assets/menu/<slug>.jpg

export type MenuItem = {
  slug: string;
  name: string;
  price: number | { full: number; half: number };
  description?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  tagline: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: 'on-wok',
    title: 'On Wok',
    tagline: 'Fired up in a blazing wok, tossed to order.',
    items: [
      { slug: 'kung-pao-chicken', name: 'Kung Pao Chicken', price: 1999, description: 'Stir-fried chicken with roasted peanuts & bell pepper in a savory sauce.' },
      { slug: 'cashew-nut-chicken', name: 'Cashew Nut Chicken', price: 2149, description: 'Stir-fried chicken topped with roasted cashew nuts, glazed in a sweet and spicy sauce.' },
      { slug: 'hot-garlic-chicken', name: 'Hot Garlic Chicken', price: 2149, description: 'Stir-fried chicken and bell pepper in a hot & spicy garlic sauce.' },
      { slug: 'oyster-chicken', name: 'Oyster Chicken', price: 2149, description: 'Stir-fried chicken with black mushroom & onion — salty, umami flavour.' },
      { slug: 'red-dragon-chicken', name: 'Red Dragon Chicken', price: 2149, description: 'Fried chicken with dry red chilli & bell pepper — hot and savory.' },
      { slug: 'spicy-chicken', name: 'Spicy Chicken', price: 2149, description: 'Fried chicken in our special Korean sauce.' },
      { slug: 'black-pepper-chicken', name: 'Black Pepper Chicken', price: 2049, description: 'Fried chicken with capsicum, bell pepper & onion in a spicy peppery sauce.' },
      { slug: 'sweet-chili-chicken', name: 'Sweet Chili Chicken', price: 2049, description: 'Fried chicken in a delicious sweet chili sauce.' },
      { slug: 'basil-chicken', name: 'Basil Chicken', price: 1949, description: 'Fried chicken with red bell pepper, onion and a fragrant pesto sauce.' },
      { slug: 'sweet-and-sour-chicken', name: 'Sweet & Sour Chicken', price: 1949, description: 'Stir-fried chicken cubes with vegetables in sweet and sour sauce.' },
      { slug: 'manchurian-chicken', name: 'Manchurian Chicken', price: 1949, description: 'All-time favourite chicken in a sweet and spicy sauce.' },
      { slug: 'shashlik-chicken', name: 'Shashlik Chicken', price: 1949, description: 'Fried chicken with bell pepper in a sweet and tangy sauce.' },
      { slug: 'roast-almond-chicken', name: 'Roast Almond Chicken', price: 2249, description: 'Stir-fried chicken with roasted almonds in a mild, salty sauce.' },
      { slug: 'roast-garlic-chicken', name: 'Roast Garlic Chicken', price: 2249, description: 'Finger-fried chicken with capsicum, onion and mushroom in a mild sauce, topped with roast garlic.' },
      { slug: 'chicken-chilli-dry', name: 'Chicken Chilli Dry', price: 2149, description: 'Stir-fried chicken slices with green chilli and a spicy kick.' },
    ],
  },
  {
    id: 'appetizers',
    title: 'Appetizers',
    tagline: 'Crispy, saucy, made for sharing.',
    items: [
      { slug: 'dynamite-chicken', name: 'Dynamite Chicken', price: 1949, description: 'Battered fried chicken cubes in a sweet and tangy sauce.' },
      // NOTE: the source menu had the Tempura Prawn / Cheese Fish descriptions swapped — confirm with the restaurant
      { slug: 'tempura-prawn', name: 'Tempura Prawn', price: 2149, description: 'Light, crispy battered prawns, deep fried.' },
      { slug: 'volcano-prawn', name: 'Volcano Prawn', price: 2149, description: 'Crunchy fried prawns in a spicy, tangy sauce.' },
      { slug: 'crispy-fried-prawn', name: 'Crispy Fried Prawn', price: 2149, description: 'Deep-fried prawns with a spicy mayo sauce.' },
      { slug: 'cheese-fish', name: 'Cheese Fish', price: 2349, description: 'Cheesy, crispy fried fish served with tartar sauce.' },
      { slug: 'finger-fish', name: 'Finger Fish', price: 1999, description: 'Crispy fried fish, hot and spicy, with a mayo sauce.' },
      { slug: 'fish-cracker', name: 'Fish Cracker', price: 649, description: 'Deep-fried crackers.' },
      { slug: 'drum-stick', name: 'Drum Stick', price: 1249, description: 'Spicy minced chicken drumsticks seasoned with Chinese spices, fried golden brown.' },
      { slug: 'spicy-korean-wings', name: 'Spicy Korean Wings', price: 1449, description: 'Deep-fried wings glazed in a spicy and tangy sauce.' },
      { slug: 'smoky-bbq-wings', name: 'Smoky BBQ Wings', price: 1449, description: 'Deep-fried chicken wings glazed in a spicy, smoky sauce.' },
    ],
  },
  {
    id: 'chow-mein',
    title: 'Chow Mein',
    tagline: 'Wok-tossed noodles, smoky and slurpable.',
    items: [
      { slug: 'chicken-chow-mein', name: 'Chicken Chow Mein', price: 1949, description: 'Chinese noodles stir-fried with julienne chicken & seasonal vegetables.' },
      { slug: 'spicy-thai-noodle', name: 'Spicy Thai Noodle', price: 1849, description: 'Egg noodles with stir-fried chicken and bell pepper.' },
      { slug: 'bangkok-style-noodle', name: 'Bangkok Style Noodle', price: 2199, description: 'Flat fettuccine-style noodles with vegetables and a spicy sauce.' },
      { slug: 'vegetable-chow-mein', name: 'Vegetable Chow Mein', price: 1749, description: 'Chinese noodles stir-fried with julienne vegetables.' },
      { slug: 'american-chop-suey', name: 'American Chop Suey', price: 1749, description: 'Stir-fried chicken in a mild glaze, served on crispy noodles.' },
      { slug: 'asian-beef-noodle', name: 'Asian Beef Noodle', price: 2149, description: 'Noodles with stir-fried vegetables and beef slices.' },
    ],
  },
  {
    id: 'rice',
    title: 'Rice',
    tagline: 'The perfect partner to every wok dish.',
    items: [
      { slug: 'chicken-fried-rice', name: 'Chicken Fried Rice', price: 1849 },
      { slug: 'egg-fried-rice', name: 'Egg Fried Rice', price: 1749 },
      { slug: 'vegetable-rice', name: 'Vegetable Rice', price: 1549 },
      { slug: 'bonwei-special-rice', name: 'Bonwei Special Rice', price: 1899 },
      { slug: 'masala-rice', name: 'Masala Rice', price: 1749 },
      { slug: 'garlic-rice', name: 'Garlic Rice', price: 1649 },
      { slug: 'steam-rice', name: 'Steamed Rice', price: 1349 },
    ],
  },
  {
    id: 'beef-special',
    title: 'Beef Special',
    tagline: 'Tender slices, bold sauces.',
    items: [
      { slug: 'crispy-shanghai-beef', name: 'Crispy Shanghai Beef', price: 2349, description: 'Crispy fried beef slices glazed in a sweet and savory sauce.' },
      { slug: 'beef-chilli-dry', name: 'Beef Chilli Dry', price: 2349, description: 'Sliced beef marinated in Chinese spices, stir-fried with green chillies and garlic in soya sauce.' },
      { slug: 'beef-in-oyster-sauce', name: 'Beef in Oyster Sauce', price: 2399, description: 'Stir-fried beef with black mushroom & seasonal vegetables in oyster sauce.' },
      { slug: 'mongolian-beef', name: 'Mongolian Beef', price: 2349, description: 'Fried beef slices with English vegetables — spicy and umami.' },
      { slug: 'mala-beef', name: 'Mala Beef', price: 2349, description: 'Fried beef with bell pepper and broccoli in a sweet and tangy glaze.' },
    ],
  },
  {
    id: 'soup',
    title: 'Soup',
    tagline: 'Slow-simmered comfort in a bowl.',
    items: [
      { slug: 'bonwei-special-soup', name: 'Bonwei Special Soup', price: { full: 2249, half: 1249 }, description: 'Thick soup with chicken, prawns, mushroom and vegetables.' },
      { slug: 'chicken-corn-soup', name: 'Chicken Corn Soup', price: { full: 1999, half: 1099 }, description: 'Thick soup with chicken and sweet corn.' },
      { slug: 'hot-and-sour-soup', name: 'Hot & Sour Soup', price: { full: 2049, half: 1149 }, description: 'All-time favourite with chicken broth, chicken & Chinese herbs.' },
      { slug: 'tom-yum-soup', name: 'Tom Yum Soup', price: { full: 2149, half: 1249 }, description: 'Clear soup with chicken and prawns — herbal, spicy and savory.' },
      { slug: 'thai-soup', name: 'Thai Soup', price: { full: 2149, half: 1199 }, description: 'Clear soup with fresh, pungent, aromatic herbs.' },
      { slug: 'chili-coriander-soup', name: 'Chili Coriander Soup', price: { full: 1649, half: 849 }, description: 'Roasted Kashmiri chilli and vegetable broth with garlic shrimp.' },
    ],
  },
  {
    id: 'beverages',
    title: 'Beverages',
    tagline: 'Cool down between bites.',
    items: [
      { slug: 'soft-drink', name: 'Soft Drink (Regular & Diet)', price: 249 },
      { slug: 'fresh-lime', name: 'Fresh Lime (Sprite, Water & Soda)', price: 349 },
      { slug: 'large-water', name: 'Large Water', price: 249 },
      { slug: 'small-water', name: 'Small Water', price: 149 },
      { slug: 'tea', name: 'Tea', price: 299 },
      { slug: 'green-tea', name: 'Green Tea', price: 299 },
      { slug: 'mint-margarita', name: 'Mint Margarita', price: 449 },
    ],
  },
];

export const formatPrice = (p: MenuItem['price']) =>
  typeof p === 'number' ? `Rs ${p.toLocaleString('en-PK')}` : `Rs ${p.full.toLocaleString('en-PK')} / ${p.half.toLocaleString('en-PK')}`;
