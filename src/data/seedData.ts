import { Category, Product, PropertyListing, VehicleHire, ServiceOffering, Coupon, StoreSettings, Order } from '../types';

export const INITIAL_SETTINGS: StoreSettings = {
  storeName: 'RA GROUP GENERAL SHOP',
  tagline: 'Everything You Need, All in One Place',
  officialPhone: '+254 700 000 000',
  officialEmail: 'info@ragroupgeneralshop.co.ke',
  officialAddress: 'RA Group Commercial Tower, Enterprise Road, Industrial Area, Nairobi, Kenya',
  currency: 'KES',
  freeDeliveryThreshold: 25000,
  bannerAnnouncement: '🔥 Nationwide Delivery Across Kenya | Instant M-Pesa STK Push | 100% Genuine Products',
};

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    icon: 'Smartphone',
    description: 'Smartphones, Laptops, 4K TVs, Audio systems & accessories',
    subcategories: [
      'Smartphones', 'Mobile Phones', 'Tablets', 'Laptops', 'Desktop Computers',
      'Computer Accessories', 'Printers', 'Scanners', 'Televisions', 'Smart TVs',
      'Home Theatre Systems', 'Speakers', 'Headphones', 'Earphones', 'Smartwatches',
      'Cameras', 'CCTV Cameras', 'Gaming Consoles', 'Video Games', 'Power Banks',
      'Chargers', 'Networking Equipment', 'Wi-Fi Routers', 'Projectors', 'Drones', 'Electronic Components'
    ],
  },
  {
    id: 'home-appliances',
    name: 'Home Appliances',
    slug: 'home-appliances',
    icon: 'Tv',
    description: 'Refrigerators, Washers, Cookers, Microwaves, Blenders & Kitchen gear',
    subcategories: [
      'Refrigerators', 'Freezers', 'Washing Machines', 'Cookers', 'Gas Cookers',
      'Electric Cookers', 'Microwaves', 'Blenders', 'Electric Kettles', 'Coffee Makers',
      'Water Dispensers', 'Vacuum Cleaners', 'Air Conditioners', 'Fans', 'Irons',
      'Water Heaters', 'Dishwashers', 'Kitchen Appliances'
    ],
  },
  {
    id: 'furniture',
    name: 'Furniture',
    slug: 'furniture',
    icon: 'Armchair',
    description: 'Sofas, Beds, Dining Tables, Office Desks, Wardrobes & Outdoor decor',
    subcategories: [
      'Sofas', 'Beds', 'Mattresses', 'Dining Tables', 'Dining Chairs', 'Office Desks',
      'Office Chairs', 'Wardrobes', 'Cabinets', 'TV Stands', 'Bookshelves',
      'Coffee Tables', 'Shoe Racks', 'Outdoor Furniture', 'School Furniture', 'Hotel Furniture'
    ],
  },
  {
    id: 'fashion-clothing',
    name: 'Fashion and Clothing',
    slug: 'fashion-clothing',
    icon: 'Shirt',
    description: "Men's, Women's & Kids' apparel, Designer footwear, Watches & Jewelry",
    subcategories: [
      "Men's Clothing", "Women's Clothing", "Children's Clothing", 'T-Shirts', 'Shirts',
      'Trousers', 'Jeans', 'Dresses', 'Skirts', 'Jackets', 'Hoodies', 'Suits',
      'Uniforms', 'Shoes', 'Sneakers', 'Sandals', 'Boots', 'Handbags', 'Watches',
      'Jewelry', 'Sunglasses', 'Fashion Accessories'
    ],
  },
  {
    id: 'beauty-personal-care',
    name: 'Beauty and Personal Care',
    slug: 'beauty-personal-care',
    icon: 'Sparkles',
    description: 'Skincare, Fragrances, Haircare, Grooming tools & Cosmetics',
    subcategories: [
      'Skincare Products', 'Haircare Products', 'Makeup', 'Perfumes', 'Deodorants',
      'Body Lotions', 'Soaps', 'Shampoos', 'Hair Extensions', 'Wigs', 'Beauty Accessories',
      'Grooming Equipment', 'Electric Shavers', 'Oral Care Products'
    ],
  },
  {
    id: 'supermarket-groceries',
    name: 'Supermarket and Groceries',
    slug: 'supermarket-groceries',
    icon: 'ShoppingBag',
    description: 'Fresh produce, Rice, Flour, Cooking Oils, Dairy & Household essentials',
    subcategories: [
      'Fresh Vegetables', 'Fresh Fruits', 'Cereals', 'Rice', 'Maize Flour', 'Wheat Flour',
      'Sugar', 'Cooking Oil', 'Milk', 'Bread', 'Eggs', 'Meat', 'Fish', 'Beverages',
      'Snacks', 'Biscuits', 'Spices', 'Frozen Foods', 'Canned Foods', 'Household Essentials'
    ],
  },
  {
    id: 'automotive-spare-parts',
    name: 'Automotive and Spare Parts',
    slug: 'automotive-spare-parts',
    icon: 'Car',
    description: 'Batteries, Tyres, Brake systems, Engine parts & Car audio',
    subcategories: [
      'Cars', 'Motorcycles', 'Vehicle Spare Parts', 'Engine Parts', 'Car Batteries',
      'Tyres', 'Rims', 'Brake Systems', 'Car Accessories', 'Motorbike Accessories',
      'Car Audio Systems', 'Vehicle Lighting', 'Lubricants', 'Car Cleaning Products', 'Vehicle Electronics'
    ],
  },
  {
    id: 'hardware-construction',
    name: 'Hardware and Construction',
    slug: 'hardware-construction',
    icon: 'Hammer',
    description: 'Cement, Roofing, Iron sheets, Power tools, Tiles & Plumbing items',
    subcategories: [
      'Cement', 'Roofing Materials', 'Iron Sheets', 'Steel Products', 'Timber', 'Paints',
      'Plumbing Materials', 'Electrical Materials', 'Tiles', 'Doors', 'Windows',
      'Locks', 'Nails', 'Screws', 'Power Tools', 'Hand Tools', 'Construction Equipment', 'Safety Equipment'
    ],
  },
  {
    id: 'agriculture-farming',
    name: 'Agriculture and Farming',
    slug: 'agriculture-farming',
    icon: 'Tractor',
    description: 'Irrigation, Seeds, Fertilizers, Animal feeds, Farm machinery & Water tanks',
    subcategories: [
      'Farm Tools', 'Irrigation Equipment', 'Farming Machinery', 'Seeds', 'Fertilizers',
      'Animal Feeds', 'Poultry Equipment', 'Dairy Equipment', 'Greenhouse Equipment',
      'Water Tanks', 'Garden Tools', 'Farming Accessories'
    ],
  },
  {
    id: 'health-wellness',
    name: 'Health and Wellness',
    slug: 'health-wellness',
    icon: 'HeartPulse',
    description: 'First aid, Health monitors, Fitness nutrition & Mobility aids',
    subcategories: [
      'First Aid Supplies', 'Fitness Equipment', 'Health Monitoring Devices',
      'Personal Hygiene Products', 'Medical Accessories', 'Mobility Aids', 'Wellness Products'
    ],
  },
  {
    id: 'sports-fitness',
    name: 'Sports and Fitness',
    slug: 'sports-fitness',
    icon: 'Dumbbell',
    description: 'Gym equipment, Treadmills, Football gear, Sportswear & Bicycles',
    subcategories: [
      'Football Equipment', 'Basketball Equipment', 'Gym Equipment', 'Dumbbells',
      'Treadmills', 'Sportswear', 'Running Shoes', 'Bicycles', 'Camping Equipment',
      'Hiking Equipment', 'Outdoor Gear', 'Swimming Accessories'
    ],
  },
  {
    id: 'baby-kids',
    name: 'Baby and Kids',
    slug: 'baby-kids',
    icon: 'Baby',
    description: 'Baby clothes, Diapers, Food, Strollers, Toys & School bags',
    subcategories: [
      'Baby Clothes', 'Baby Shoes', 'Diapers', 'Baby Food', 'Baby Toys',
      'Baby Strollers', 'Baby Beds', 'School Bags', 'Children Furniture', 'Baby Care Products'
    ],
  },
  {
    id: 'books-stationery',
    name: 'Books and Stationery',
    slug: 'books-stationery',
    icon: 'BookOpen',
    description: 'Textbooks, Novels, Office stationery, Paper, Pens & Art supplies',
    subcategories: [
      'School Textbooks', 'University Textbooks', 'Novels', 'Religious Books',
      'Exercise Books', 'Pens', 'Pencils', 'Office Stationery', 'Printing Paper',
      'Calculators', 'School Supplies', 'Art Supplies'
    ],
  },
  {
    id: 'office-business-supplies',
    name: 'Office and Business Supplies',
    slug: 'office-business-supplies',
    icon: 'Briefcase',
    description: 'Office desks, POS systems, Barcode scanners & Paper shredders',
    subcategories: [
      'Office Furniture', 'Printers', 'Photocopiers', 'Paper Shredders',
      'Office Electronics', 'Filing Cabinets', 'POS Systems', 'Barcode Scanners',
      'Receipt Printers', 'Business Equipment'
    ],
  },
  {
    id: 'home-living',
    name: 'Home and Living',
    slug: 'home-living',
    icon: 'Home',
    description: 'Curtains, Carpets, Bedding, Cookware, Dinnerware & Wall clocks',
    subcategories: [
      'Curtains', 'Carpets', 'Rugs', 'Bedding', 'Blankets', 'Pillows',
      'Kitchenware', 'Cookware', 'Dinner Sets', 'Storage Containers',
      'Home Decorations', 'Wall Clocks', 'Lighting', 'Cleaning Supplies'
    ],
  },
  {
    id: 'pets-animals',
    name: 'Pets and Animals',
    slug: 'pets-animals',
    icon: 'Dog',
    description: 'Dog food, Cat accessories, Pet beds, Grooming kits & Animal care',
    subcategories: [
      'Pet Food', 'Pet Beds', 'Pet Toys', 'Pet Grooming Products', 'Pet Accessories', 'Animal Care Equipment'
    ],
  },
  {
    id: 'industrial-equipment',
    name: 'Industrial Equipment',
    slug: 'industrial-equipment',
    icon: 'Factory',
    description: 'Heavy diesel generators, Water pumps, Welding rigs & Compressors',
    subcategories: [
      'Generators', 'Water Pumps', 'Welding Machines', 'Compressors', 'Industrial Tools',
      'Manufacturing Equipment', 'Safety Gear', 'Workshop Equipment'
    ],
  },
  {
    id: 'solar-renewable-energy',
    name: 'Solar and Renewable Energy',
    slug: 'solar-renewable-energy',
    icon: 'SunMedium',
    description: 'Solar panels, Lithium batteries, Pure sine wave inverters & Solar lights',
    subcategories: [
      'Solar Panels', 'Solar Batteries', 'Solar Inverters', 'Solar Lighting',
      'Solar Water Pumps', 'Backup Power Systems', 'Power Stations', 'Solar Accessories'
    ],
  },
  {
    id: 'travel-luggage',
    name: 'Travel and Luggage',
    slug: 'travel-luggage',
    icon: 'Luggage',
    description: 'Hard-shell suitcases, Backpacks, Duffel bags & Travel organizers',
    subcategories: [
      'Travel Bags', 'Suitcases', 'Backpacks', 'Travel Accessories', 'Camping Bags', 'Travel Organizers'
    ],
  },
  {
    id: 'security-safety',
    name: 'Security and Safety',
    slug: 'security-safety',
    icon: 'ShieldCheck',
    description: 'CCTV IP systems, Smart biometric locks, Fire extinguishers & Alarms',
    subcategories: [
      'CCTV Systems', 'Alarm Systems', 'Smart Locks', 'Access Control Systems',
      'Fire Extinguishers', 'Smoke Detectors', 'Safety Equipment', 'Security Lighting'
    ],
  },
  {
    id: 'toys-entertainment',
    name: 'Toys and Entertainment',
    slug: 'toys-entertainment',
    icon: 'Gamepad2',
    description: 'STEM educational toys, Board games, Guitars & Gaming consoles',
    subcategories: [
      "Children's Toys", 'Educational Toys', 'Board Games', 'Gaming Accessories',
      'Musical Instruments', 'Entertainment Equipment'
    ],
  },
  {
    id: 'real-estate-property',
    name: 'Real Estate and Property',
    slug: 'real-estate-property',
    icon: 'Building2',
    description: 'Prime titled land, Residential homes for sale & rent, Commercial spaces',
    subcategories: [
      'Land for Sale', 'Houses for Sale', 'Houses for Rent', 'Commercial Property', 'Apartments', 'Property Inquiries'
    ],
  },
  {
    id: 'vehicle-hire-rental',
    name: 'Vehicle Hire and Rental',
    slug: 'vehicle-hire-rental',
    icon: 'CarFront',
    description: 'SUV rentals, Safari Land Cruisers, Vans, Haulage trucks & Chauffeurs',
    subcategories: [
      'Car Hire', 'Van Hire', 'Truck Hire', 'Event Vehicle Hire', 'Corporate Vehicle Hire'
    ],
  },
  {
    id: 'services',
    name: 'Services',
    slug: 'services',
    icon: 'Wrench',
    description: 'Certified IT solutions, Solar installation, Electrical, Plumbing & Maintenance',
    subcategories: [
      'IT Services', 'Website Development', 'Computer Repair', 'Electrical Installation',
      'Plumbing Services', 'Cleaning Services', 'Furniture Installation', 'Appliance Repair',
      'Delivery Services', 'General Maintenance'
    ],
  },
  {
    id: 'other-products',
    name: 'Other Products',
    slug: 'other-products',
    icon: 'Package',
    description: 'Specialty items, Seasonal offers, Surplus stock & Unique sundries',
    subcategories: [
      'Seasonal Items', 'Gift Sets', 'Specialty Imports', 'General Goods'
    ],
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  // 1. Featured Best Sellers from Design
  {
    id: 'prod-iphone-15-pro',
    name: 'iPhone 15 Pro',
    sku: 'APL-IP15P-128',
    category: 'electronics',
    subcategory: 'Smartphones',
    brand: 'Apple',
    description: 'A17 Pro chip, aerospace-grade titanium design, Action button, and 48MP main camera with 3x optical zoom.',
    regularPrice: 112000,
    discountedPrice: 99000,
    images: [
      'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 25,
    rating: 5.0,
    reviewsCount: 128,
    specifications: {
      'Display': '6.1" Super Retina XDR OLED 120Hz',
      'Processor': 'Apple A17 Pro (3nm)',
      'Rear Camera': '48MP + 12MP + 12MP 3x Telephoto',
      'Battery': 'All-day battery life with USB-C',
    },
    warranty: '1 Year Apple Official Warranty',
    featured: true,
    isBestSeller: true,
    status: 'active',
  },
  {
    id: 'prod-macbook-air-m2',
    name: 'MacBook Air M2',
    sku: 'APL-MBA-M2-256',
    category: 'electronics',
    subcategory: 'Laptops',
    brand: 'Apple',
    description: 'Strikingly thin design with the lightning-fast Apple M2 chip, 13.6-inch Liquid Retina display, and up to 18 hours of battery life.',
    regularPrice: 149000,
    discountedPrice: 129000,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 18,
    rating: 5.0,
    reviewsCount: 89,
    specifications: {
      'Chip': 'Apple M2 (8-core CPU, 8-core GPU)',
      'Memory': '8GB Unified Memory / 256GB SSD',
      'Screen': '13.6" Liquid Retina with True Tone',
      'Battery': 'Up to 18 Hours video playback',
    },
    warranty: '1 Year Apple Official Warranty',
    featured: true,
    isBestSeller: true,
    status: 'active',
  },
  {
    id: 'prod-samsung-watch-6',
    name: 'Samsung Galaxy Watch 6',
    sku: 'SAM-GW6-44MM',
    category: 'electronics',
    subcategory: 'Smartwatches',
    brand: 'Samsung',
    description: 'Advanced sleep coaching, heart rate monitoring, body composition analysis (BIA), and sapphire crystal display with sapphire durability.',
    regularPrice: 80000,
    discountedPrice: 64900,
    images: [
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 32,
    rating: 5.0,
    reviewsCount: 76,
    specifications: {
      'Size': '44mm Armor Aluminum Frame',
      'Display': '1.5" Super AMOLED Sapphire Crystal',
      'Sensors': 'BioActive Sensor, ECG, Blood Pressure, Temperature',
      'Battery': 'Up to 40 Hours fast wireless charging',
    },
    warranty: '24 Months Samsung East Africa Warranty',
    featured: true,
    isBestSeller: true,
    status: 'active',
  },
  {
    id: 'prod-nike-air-force-1',
    name: 'Nike Air Force 1',
    sku: 'NKE-AF1-07-OG',
    category: 'fashion-clothing',
    subcategory: 'Shoes',
    brand: 'Nike',
    description: 'The radiance lives on with pristine white leather, classic stitched overlays, bold color accents, and full-length encapsulated Nike Air cushioning.',
    regularPrice: 49900,
    discountedPrice: 44900,
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: ['US 8', 'US 9', 'US 10', 'US 11'],
    stock: 28,
    rating: 5.0,
    reviewsCount: 63,
    specifications: {
      'Upper': 'Stitched genuine leather overlays',
      'Sole': 'Non-marking rubber cupsole with pivot circle',
      'Cushioning': 'Nike Air Sole technology',
    },
    warranty: '100% Verified Authentic',
    featured: true,
    isBestSeller: true,
    status: 'active',
  },
  {
    id: 'prod-elec-2',
    name: 'Apple iPhone 16 Pro Max (256GB) Natural Titanium',
    sku: 'APL-IP16PM-256',
    category: 'electronics',
    subcategory: 'Smartphones',
    brand: 'Apple',
    description: 'Featuring grade 5 titanium design with a larger 6.9-inch Super Retina XDR display, Camera Control, 48MP Fusion camera, and A18 Pro chip.',
    regularPrice: 235000,
    discountedPrice: 219000,
    images: [
      'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['Natural Titanium', 'Desert Titanium', 'Black Titanium', 'White Titanium'],
    sizes: ['256GB', '512GB', '1TB'],
    stock: 18,
    rating: 4.9,
    reviewsCount: 112,
    specifications: {
      'Screen': '6.9" ProMotion OLED 120Hz',
      'Chipset': 'Apple A18 Pro Bionic',
      'Camera': '48MP Main + 48MP Ultra Wide + 12MP 5x Telephoto',
      'Battery Life': 'Up to 33 hours video playback',
    },
    warranty: '1 Year Apple International Warranty',
    featured: true,
    isBestSeller: true,
    status: 'active',
  },
  {
    id: 'prod-elec-3',
    name: 'LG 65-Inch OLED evo C4 4K UHD Smart webOS TV',
    sku: 'LG-65OLED-C4',
    category: 'electronics',
    subcategory: 'Smart TVs',
    brand: 'LG',
    description: 'Infinite contrast, 100% color fidelity, α9 AI Processor 4K Gen7, Dolby Vision & Atmos, 144Hz VRR perfect for movies and PlayStation 5.',
    regularPrice: 260000,
    discountedPrice: 234999,
    images: [
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 12,
    rating: 4.8,
    reviewsCount: 46,
    specifications: {
      'Resolution': '3840 x 2160 4K UHD OLED',
      'Refresh Rate': '144Hz Native',
      'Audio': '40W 2.2 Channel Dolby Atmos',
      'Connectivity': '4x HDMI 2.1, 3x USB, Optical, Wi-Fi 6',
    },
    warranty: '2 Years LG Official Warranty with Free Wall Mount & Installation in Nairobi',
    featured: true,
    status: 'active',
  },
  {
    id: 'prod-elec-4',
    name: 'Sony WH-1000XM5 Wireless Noise-Canceling Headphones',
    sku: 'SNY-WH1000XM5-BLK',
    category: 'electronics',
    subcategory: 'Headphones',
    brand: 'Sony',
    description: 'Industry-leading noise cancelation with two processors and 8 microphones for superior sound quality and crystal clear hands-free calls.',
    regularPrice: 48000,
    discountedPrice: 42500,
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['Black', 'Silver', 'Midnight Blue'],
    stock: 35,
    rating: 4.9,
    reviewsCount: 140,
    specifications: {
      'Battery': '30 Hours with ANC on, 3 min charge = 3 hours playback',
      'Drivers': '30mm precision-engineered Carbon Fiber',
      'Codecs': 'LDAC, AAC, SBC',
      'Weight': '250g Ultra-comfortable',
    },
    warranty: '1 Year Sony Warranty',
    isFlashSale: true,
    status: 'active',
  },
  {
    id: 'prod-elec-5',
    name: 'HP Spectre x360 14" 2.8K OLED Intel Core Ultra 7 32GB RAM / 1TB SSD',
    sku: 'HP-SPEC-14-U7',
    category: 'electronics',
    subcategory: 'Laptops',
    brand: 'HP',
    description: 'Convertible 2-in-1 touchscreen luxury ultrabook with AI Intel Core Ultra 7 processor, 9MP night-vision camera, and all-day battery life.',
    regularPrice: 220000,
    discountedPrice: 198000,
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 14,
    rating: 4.8,
    reviewsCount: 29,
    specifications: {
      'Screen': '14.0" 2.8K (2880 x 1800) OLED 120Hz Touch',
      'CPU': 'Intel Core Ultra 7 155H with NPU AI',
      'Memory': '32GB LPDDR5x RAM',
      'Storage': '1TB PCIe Gen4 NVMe M.2 SSD',
      'OS': 'Windows 11 Pro Genuine License',
    },
    warranty: '2 Years Manufacturer Warranty',
    status: 'active',
  },

  // 2. Home Appliances
  {
    id: 'prod-app-1',
    name: 'Samsung 500L Inverter Double Door Refrigerator with Water Dispenser',
    sku: 'SAM-REF-500L-SS',
    category: 'home-appliances',
    subcategory: 'Refrigerators',
    brand: 'Samsung',
    description: 'Twin Cooling Plus technology preserves freshness up to 2x longer with independent cooling zones. Digital Inverter consumes 50% less electricity.',
    regularPrice: 145000,
    discountedPrice: 129500,
    images: [
      'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 15,
    rating: 4.8,
    reviewsCount: 52,
    specifications: {
      'Capacity': '500 Litres Gross',
      'Cooling': 'No Frost Twin Cooling Plus',
      'Energy Rating': '4 Star Inverter Low Power',
      'Finish': 'Fingerprint Resistant Stainless Steel',
    },
    warranty: '10 Years Compressor Warranty + 2 Years General',
    featured: true,
    isBestSeller: true,
    status: 'active',
  },
  {
    id: 'prod-app-2',
    name: 'Ramtons 4 Gas + 2 Electric Hotplates Range Cooker (90x60cm)',
    sku: 'RMT-CKR-9060',
    category: 'home-appliances',
    subcategory: 'Cookers',
    brand: 'Ramtons',
    description: 'Heavy-duty freestanding cooking range with electric rotisserie oven, cast iron pan supports, automatic pulse ignition, and safety flame failure valves.',
    regularPrice: 85000,
    discountedPrice: 76500,
    images: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 20,
    rating: 4.7,
    reviewsCount: 38,
    specifications: {
      'Burners': '4 High-efficiency Gas Burners + 2 Rapid Electric Plates',
      'Oven': '90L Turbo Fan Assisted Multi-function Electric Oven',
      'Safety': 'Full Flame Failure Device (FFD)',
    },
    warranty: '2 Years Ramtons Warranty',
    status: 'active',
  },
  {
    id: 'prod-app-3',
    name: 'LG Vivace 9kg Front Load AI Direct Drive Washing Machine',
    sku: 'LG-WASH-9KG-DD',
    category: 'home-appliances',
    subcategory: 'Washing Machines',
    brand: 'LG',
    description: 'AI DD motor detects fabric softness and optimizes cycle automatically. Steam+ eliminates 99.9% of allergens and pet dander.',
    regularPrice: 98000,
    discountedPrice: 89000,
    images: [
      'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 11,
    rating: 4.9,
    reviewsCount: 64,
    specifications: {
      'Capacity': '9kg Wash / 1400 RPM Spin',
      'Smart Tech': 'ThinQ Wi-Fi Remote Control & Diagnostics',
      'Steam Technology': 'LG Steam+ Allergy Care',
    },
    warranty: '10 Years Direct Drive Motor Warranty',
    status: 'active',
  },
  {
    id: 'prod-app-4',
    name: 'Nutribullet Pro 900W Nutrient Extractor Blender',
    sku: 'NTB-BLD-900W',
    category: 'home-appliances',
    subcategory: 'Blenders',
    brand: 'Nutribullet',
    description: 'High-torque 900W power base pulverizes the toughest seeds, fruits, nuts, and greens into silky smooth superfood smoothies in seconds.',
    regularPrice: 16500,
    discountedPrice: 13999,
    images: [
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 45,
    rating: 4.8,
    reviewsCount: 95,
    specifications: {
      'Power': '900 Watts Heavy Duty',
      'Cups': '1x 900ml Colossal Cup, 1x 700ml Tall Cup + To-Go Lids',
      'Blades': 'Stainless Steel Extractor Blade',
    },
    warranty: '1 Year Warranty',
    isFlashSale: true,
    status: 'active',
  },

  // 3. Furniture
  {
    id: 'prod-furn-1',
    name: 'Royal Chesterfield 7-Seater Luxury Velvet Living Room Sofa Set',
    sku: 'RA-FURN-CHEST-7S',
    category: 'furniture',
    subcategory: 'Sofas',
    brand: 'RA Home Living',
    description: 'Handcrafted tufted deep button Chesterfield set made with high-density orthopaedic foam, kiln-dried hardwood frame, and stain-resistant velvet fabric.',
    regularPrice: 180000,
    discountedPrice: 155000,
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['Deep Royal Navy', 'Emerald Green', 'Charcoal Gray', 'Warm Beige'],
    stock: 8,
    rating: 4.9,
    reviewsCount: 42,
    specifications: {
      'Configuration': '3-Seater + 2-Seater + 2 Single Armchairs',
      'Timber': 'Hardwood Mahogany & Cypress internal skeleton',
      'Cushions': 'High resilience foam with pocket coil spring suspension',
    },
    warranty: '5 Years Structural Warranty',
    featured: true,
    status: 'active',
  },
  {
    id: 'prod-furn-2',
    name: 'King Size Solid Hardwood Bed Frame with Upholstered Headboard (6x6 ft)',
    sku: 'RA-FURN-BED-6X6',
    category: 'furniture',
    subcategory: 'Beds',
    brand: 'RA Craftsmen',
    description: 'Timeless architectural bedroom centerpiece built from cured Elgon Teak with reinforced center support rails and integrated hidden USB charging ports.',
    regularPrice: 95000,
    discountedPrice: 82000,
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: ['5x6 ft (Queen)', '6x6 ft (Standard King)', '7x6 ft (Super King)'],
    stock: 12,
    rating: 4.8,
    reviewsCount: 31,
    specifications: {
      'Dimensions': 'Fits standard 6x6 ft Kenyan Mattress',
      'Wood': '100% Solid Kiln-Dried Hardwood',
      'Headboard': 'Padded linen fabric acoustic headboard',
    },
    warranty: '5 Years Wood Structural Warranty',
    status: 'active',
  },

  // 4. Fashion and Clothing
  {
    id: 'prod-fash-1',
    name: "Men's Italian Tailored Slim Fit 3-Piece Wool Suit",
    sku: 'RA-SUIT-ITL-3P',
    category: 'fashion-clothing',
    subcategory: 'Suits',
    brand: 'Sartoriale Milano',
    description: 'Precision cut slim fit 3-piece suit consisting of jacket, waistcoat, and matching trousers crafted from breathable fine merino wool blend.',
    regularPrice: 32000,
    discountedPrice: 26500,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['Midnight Navy', 'Charcoal Slate', 'Classic Black'],
    sizes: ['38R', '40R', '42R', '44R', '46R'],
    stock: 25,
    rating: 4.8,
    reviewsCount: 57,
    specifications: {
      'Material': '80% Fine Merino Wool, 20% Silk-Touch Viscose',
      'Lining': 'Breathable cupro jacquard interior lining',
      'Includes': 'Blazer, Double-Breasted Vest, Flat-front Trousers',
    },
    featured: true,
    status: 'active',
  },
  {
    id: 'prod-fash-2',
    name: 'Nike Air Jordan 1 Retro High OG Chicago Lost & Found',
    sku: 'NKE-AJ1-CHI-26',
    category: 'fashion-clothing',
    subcategory: 'Sneakers',
    brand: 'Nike',
    description: 'The legendary silhouette crafted with aged premium leather, vintage yellowed midsole, cracked black leather collar, and iconic Chicago colorway.',
    regularPrice: 38000,
    discountedPrice: 32500,
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: ['US 8', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    stock: 16,
    rating: 4.9,
    reviewsCount: 180,
    specifications: {
      'Upper': 'Full-grain tumbled genuine leather',
      'Cushioning': 'Encapsulated Air-Sole unit in heel',
      'Authenticity': '100% Verified Authentic with barcode validation',
    },
    isBestSeller: true,
    status: 'active',
  },

  // 5. Beauty and Personal Care
  {
    id: 'prod-beauty-1',
    name: 'Dior Sauvage Eau de Parfum for Men (100ml)',
    sku: 'DIOR-SV-EDP-100',
    category: 'beauty-personal-care',
    subcategory: 'Perfumes',
    brand: 'Dior',
    description: 'An intensely fresh composition, bathed in warm sunset hues. Reggio di Calabria Bergamot with smoky Papua New Guinean vanilla absolute.',
    regularPrice: 28500,
    discountedPrice: 24500,
    images: [
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 30,
    rating: 4.9,
    reviewsCount: 210,
    specifications: {
      'Fragrance Type': 'Eau de Parfum (EDP)',
      'Volume': '100ml / 3.4 oz spray',
      'Origin': 'Made in France (Original Authenticity Batch Code Included)',
    },
    featured: true,
    status: 'active',
  },

  // 6. Supermarket and Groceries
  {
    id: 'prod-groc-1',
    name: 'Daawat Traditional Pure Long Grain Basmati Rice (5kg)',
    sku: 'DWT-RICE-5KG',
    category: 'supermarket-groceries',
    subcategory: 'Rice',
    brand: 'Daawat',
    description: 'Aged to perfection for over 2 years in Himalayan foothills. Slender pearl grains elongate up to 2.5 times when cooked with enchanting aroma.',
    regularPrice: 1850,
    discountedPrice: 1650,
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 120,
    rating: 4.9,
    reviewsCount: 310,
    specifications: {
      'Weight': '5 Kilograms sealed bag',
      'Grain Type': '1121 Extra Long Aged Grain',
      'Aroma': 'Rich Himalayan natural floral aroma',
    },
    isBestSeller: true,
    status: 'active',
  },
  {
    id: 'prod-groc-2',
    name: 'Fresh Fry Pure Vegetable Cooking Oil (5 Litre Jerrycan)',
    sku: 'PW-FF-OIL-5L',
    category: 'supermarket-groceries',
    subcategory: 'Cooking Oil',
    brand: 'Fresh Fry',
    description: 'Triple refined cholesterol-free pure vegetable cooking oil fortified with Vitamins A & D, ideal for all frying and roasting needs.',
    regularPrice: 1650,
    discountedPrice: 1480,
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 90,
    rating: 4.8,
    reviewsCount: 145,
    specifications: {
      'Volume': '5 Litres',
      'Cholesterol': 'Zero Cholesterol, Heart Friendly',
    },
    status: 'active',
  },

  // 7. Automotive and Spare Parts
  {
    id: 'prod-auto-1',
    name: 'Bosch S4 Maintenance-Free Car Battery (70AH 12V)',
    sku: 'BSH-BAT-S4-70AH',
    category: 'automotive-spare-parts',
    subcategory: 'Car Batteries',
    brand: 'Bosch',
    description: 'PowerFrame grid technology delivers outstanding starting power, extended service life, and 100% maintenance-free performance for Japanese and European vehicles.',
    regularPrice: 16500,
    discountedPrice: 14200,
    images: [
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 40,
    rating: 4.8,
    reviewsCount: 68,
    specifications: {
      'Voltage / Capacity': '12V 70Ah 630 CCA',
      'Terminals': 'Standard JIS Thick Post Terminal',
      'Compatibility': 'Toyota Prado, Harrier, Premio, Subaru Forester, Mazda CX-5',
    },
    warranty: '18 Months Replacement Warranty',
    status: 'active',
  },
  {
    id: 'prod-auto-2',
    name: 'Michelin Primacy 4 225/55 R18 All-Season Car Tyre',
    sku: 'MCH-TYR-225-55-18',
    category: 'automotive-spare-parts',
    subcategory: 'Tyres',
    brand: 'Michelin',
    description: 'Exceptional wet braking performance, superior fuel efficiency, and class-leading tread longevity designed for Kenyan road conditions.',
    regularPrice: 22500,
    discountedPrice: 19800,
    images: [
      'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 32,
    rating: 4.9,
    reviewsCount: 54,
    specifications: {
      'Size': '225/55R18 102V Extra Load',
      'Treadwear Rating': '500 A A',
      'Manufacture Date': 'Fresh 2026 Batch Production',
    },
    warranty: '5 Years Manufacturer Guarantee',
    status: 'active',
  },

  // 8. Hardware and Construction
  {
    id: 'prod-hard-1',
    name: 'DeWalt 20V MAX XR Brushless Cordless Drill & Impact Driver Combo Kit',
    sku: 'DEW-DCK280C2',
    category: 'hardware-construction',
    subcategory: 'Power Tools',
    brand: 'DeWalt',
    description: 'Industrial brushless motors deliver up to 57% more runtime. Includes 1/2" Hammer Drill, 1/4" Impact Driver, two 5.0Ah XR batteries, fast charger, and ballistic contractor bag.',
    regularPrice: 58000,
    discountedPrice: 49500,
    images: [
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 22,
    rating: 4.9,
    reviewsCount: 77,
    specifications: {
      'Motor': 'Heavy duty Brushless XR',
      'Batteries': '2x 20V MAX 5.0Ah Lithium Ion',
      'Torque': 'Up to 2,000 in-lbs max torque',
    },
    warranty: '3 Years DeWalt Warranty',
    featured: true,
    status: 'active',
  },
  {
    id: 'prod-hard-2',
    name: 'Bamburi Power Plus 42.5N High Strength Structural Cement (50kg Bag)',
    sku: 'BAM-CEM-425-50K',
    category: 'hardware-construction',
    subcategory: 'Cement',
    brand: 'Bamburi Cement',
    description: 'Kenya standard KS 02-1262 CEM I 42.5N. Engineered for heavy civil construction, multi-storey suspended slabs, columns, bridges, and pre-cast concrete.',
    regularPrice: 850,
    discountedPrice: 780,
    images: [
      'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 800,
    rating: 4.9,
    reviewsCount: 160,
    specifications: {
      'Grade': 'CEM I 42.5N High Early Strength',
      'Packaging': '50kg Moisture-resistant Craft Bag',
      'Bulk Orders': 'Site delivery available for full trailer loads (600+ bags)',
    },
    status: 'active',
  },

  // 9. Solar and Renewable Energy
  {
    id: 'prod-solar-1',
    name: 'Jinko Solar 585W Tiger Neo N-Type Bifacial Solar Panel',
    sku: 'JNK-SOL-585W-BF',
    category: 'solar-renewable-energy',
    subcategory: 'Solar Panels',
    brand: 'Jinko Solar',
    description: 'Next-gen N-Type TOPCon technology achieves an incredible 22.65% module efficiency. Dual-sided glass generates up to 25% additional rear energy yield.',
    regularPrice: 21000,
    discountedPrice: 17500,
    images: [
      'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 75,
    rating: 4.9,
    reviewsCount: 89,
    specifications: {
      'Rated Power': '585 Watts Peak (STC)',
      'Cell Type': '144 Monocrystalline Half-cut Cells',
      'Efficiency': '22.65% High Performance',
      'Dimensions': '2278 x 1134 x 30 mm',
    },
    warranty: '25-Year Linear Power Warranty + 12-Year Product Warranty',
    featured: true,
    status: 'active',
  },
  {
    id: 'prod-solar-2',
    name: 'Deye 5kW Hybrid Inverter with 48V 10.2kWh Lithium Iron Phosphate Battery',
    sku: 'DEYE-HYB-5KW-10KWH',
    category: 'solar-renewable-energy',
    subcategory: 'Solar Inverters',
    brand: 'Deye',
    description: 'Complete home uninterruptible power system. Powers refrigerators, lights, TVs, water pumps, and air conditioning seamlessly during grid blackouts.',
    regularPrice: 420000,
    discountedPrice: 385000,
    images: [
      'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 9,
    rating: 4.9,
    reviewsCount: 33,
    specifications: {
      'Inverter Capacity': '5000W Pure Sine Wave Hybrid',
      'Battery Chemistry': 'LiFePO4 10.24kWh (6,000+ Cycles)',
      'Transfer Time': '< 4ms (Zero interruption to sensitive electronics)',
      'Monitoring': 'Integrated Wi-Fi Solarman App',
    },
    warranty: '10 Years Battery Warranty + 5 Years Inverter Warranty',
    featured: true,
    status: 'active',
  },

  // 10. Security and Safety
  {
    id: 'prod-sec-1',
    name: 'Hikvision 8-Camera 5MP AcuSense 4K Surveillance System with 2TB HDD',
    sku: 'HIK-8CAM-5MP-KIT',
    category: 'security-safety',
    subcategory: 'CCTV Systems',
    brand: 'Hikvision',
    description: 'Professional human and vehicle target classification with deep learning algorithms. Full color night vision with white-light strobe and siren alarms.',
    regularPrice: 85000,
    discountedPrice: 72000,
    images: [
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 19,
    rating: 4.8,
    reviewsCount: 47,
    specifications: {
      'Resolution': '5MP Ultra HD (2560 x 1944)',
      'Night Vision': 'ColorVu 24/7 Full Color Night Vision up to 30m',
      'Storage': '2TB Western Digital Purple Surveillance HDD included',
      'Mobile Access': 'Hik-Connect App for iOS and Android',
    },
    warranty: '2 Years Manufacturer Warranty',
    status: 'active',
  },

  // 11. Agriculture and Farming
  {
    id: 'prod-agri-1',
    name: 'Honda GX160 5.5HP High Pressure Petrol Water Pump (3-Inch)',
    sku: 'HND-GX160-3IN',
    category: 'agriculture-farming',
    subcategory: 'Irrigation Equipment',
    brand: 'Honda',
    description: 'Genuine Japanese 4-stroke overhead valve engine with cast iron impeller. Delivers up to 60,000 litres per hour flow rate for farm irrigation.',
    regularPrice: 52000,
    discountedPrice: 46000,
    images: [
      'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 25,
    rating: 4.9,
    reviewsCount: 62,
    specifications: {
      'Engine': 'Honda GX160 163cc 4-Stroke OHV',
      'Suction/Discharge': '3 Inch (80mm)',
      'Max Head': '30 Meters (3.0 Bar pressure)',
    },
    warranty: '1 Year Honda Official Warranty',
    status: 'active',
  },

  // 12. Sports and Fitness
  {
    id: 'prod-sport-1',
    name: 'NordicTrack T-Series 7.5S Foldable Smart Treadmill with 10" Touchscreen',
    sku: 'NRD-TRD-75S',
    category: 'sports-fitness',
    subcategory: 'Treadmills',
    brand: 'NordicTrack',
    description: 'Interactive iFIT studio workouts with automatic trainer speed and incline control. Features FlexSelect cushioning to protect knees and joints.',
    regularPrice: 195000,
    discountedPrice: 168000,
    images: [
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 7,
    rating: 4.8,
    reviewsCount: 22,
    specifications: {
      'Motor': '3.0 CHP Commercial Plus Motor',
      'Speed': '0 - 20 km/h Digital QuickSpeed',
      'Incline': '0 - 12% OneTouch Incline',
      'User Capacity': 'Up to 135 kg',
    },
    warranty: '5 Years Frame & Motor Warranty',
    status: 'active',
  },

  // 13. Office & Business Supplies
  {
    id: 'prod-off-1',
    name: 'Epson EcoTank L3250 Wi-Fi All-in-One Ink Tank Printer',
    sku: 'EPS-ET-L3250',
    category: 'office-business-supplies',
    subcategory: 'Printers',
    brand: 'Epson',
    description: 'Cartridge-free printing with ultra-low cost per page. Includes up to 3 years worth of ink in the box (8,100 black pages and 6,500 color pages).',
    regularPrice: 28500,
    discountedPrice: 24999,
    images: [
      'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 35,
    rating: 4.8,
    reviewsCount: 84,
    specifications: {
      'Functions': 'Print, Scan, Copy with Wireless Wi-Fi Direct',
      'Page Yield': 'Up to 8,100 pages Black / 6,500 pages Color per fill',
      'Print Speed': 'Up to 33 ppm mono, 15 ppm color',
    },
    warranty: '2 Years Epson Official East Africa Warranty',
    status: 'active',
  },
];

export const INITIAL_PROPERTIES: PropertyListing[] = [
  {
    id: 'prop-1',
    title: 'Luxury 4-Bedroom All-Ensuite Villa with Heated Pool',
    type: 'house_sale',
    price: 85000000,
    location: 'Miotoni Road, Karen',
    county: 'Nairobi',
    bedrooms: 4,
    bathrooms: 5,
    size: '0.5 Acre Gated Compound (6,200 sq.ft built area)',
    description: 'Stunning contemporary European architecture with soaring double-volume ceilings, imported German kitchen with Miele appliances, mature indigenous trees, solar backup, and staff quarters for two.',
    features: ['Private Heated Swimming Pool', 'Clubhouse & Tennis Court', 'Borehole Water Supply', 'Smart Home Automation', '24/7 Armed Security Gated Community'],
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ],
  },
  {
    id: 'prop-2',
    title: 'Prime 1/4 Acre Commercial / Residential Plot (Ready Title)',
    type: 'land',
    price: 14500000,
    location: 'Tatu City Buffer, Ruiru',
    county: 'Kiambu',
    size: '100ft x 100ft (0.25 Acre)',
    description: 'Flat red soil plot situated directly along the newly tarmacked Kamiti-Ruiru Link Road. Ideal for multi-storey residential apartments or corporate logistics depot.',
    features: ['Ready Freehold Title Deed', 'Tarmac Road Frontage', 'Three-Phase Electricity Onsite', 'Mains Water & Sewerage Ready'],
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'
    ],
  },
  {
    id: 'prop-3',
    title: 'Executive 3-Bedroom Penthouse with Panoramic City Views',
    type: 'house_rent',
    price: 250000, // Monthly Rent KES
    location: 'Dennis Pritt Road, Kilimani',
    county: 'Nairobi',
    bedrooms: 3,
    bathrooms: 4,
    size: '3,400 sq.ft',
    description: 'Fully furnished luxury penthouse with wraparound terrace, rooftop infinity pool, high-speed elevator, full power backup generator, and dedicated two basement parking bays.',
    features: ['Full Power Generator Backup', 'Rooftop Heated Pool & Gym', 'Biometric Access Control', 'Furnished to 5-Star Standard'],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80'
    ],
  },
];

export const INITIAL_VEHICLES: VehicleHire[] = [
  {
    id: 'veh-1',
    title: 'Toyota Land Cruiser Prado TX-L (Latest Facelift)',
    type: 'car',
    ratePerDay: 14000,
    capacity: '7 Passengers',
    transmission: 'Automatic',
    fuel: 'Diesel',
    available: true,
    features: ['Full-Time 4WD with Diff-Lock', 'Dual Sunroof & Leather Seats', 'Unlimited Mileage in Kenya', 'Self-Drive or Chauffeur Driven'],
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80'
    ],
  },
  {
    id: 'veh-2',
    title: 'Toyota HiAce VIP Executive Tourer (14 Seater)',
    type: 'van',
    ratePerDay: 16000,
    capacity: '14 Passengers',
    transmission: 'Manual',
    fuel: 'Diesel',
    available: true,
    features: ['Air Conditioned High Roof', 'Reclining Captain Seats with USB', 'Pop-Up Roof for Wildlife Viewing', 'Professional Driver Included'],
    images: [
      'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80'
    ],
  },
  {
    id: 'veh-3',
    title: 'Isuzu NPR 3.5 Ton Commercial Box Truck with Tail Lift',
    type: 'truck',
    ratePerDay: 18500,
    capacity: '3,500 KG Payload',
    transmission: 'Manual',
    fuel: 'Diesel',
    available: true,
    features: ['Hydraulic Tail Lift for Pallets', 'Weatherproof Aluminum Cargo Body', 'Inter-County Transport Permit', 'Experienced Driver & Turnboy'],
    images: [
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80'
    ],
  },
];

export const INITIAL_SERVICES: ServiceOffering[] = [
  {
    id: 'srv-1',
    title: 'Residential & Commercial Solar PV Installation',
    category: 'Solar and Renewable Energy',
    startingPrice: 35000,
    duration: '1 - 3 Days',
    description: 'Certified EPRA solar engineers handle complete design, load calculations, roofing structural assessment, inverter configuration, and net-metering compliance.',
    features: ['EPRA Class T3 Certified Engineers', 'Comprehensive Earthing & Surge Protection', 'Free Site Audit in Nairobi & Kiambu', '1 Year Free Routine Maintenance'],
  },
  {
    id: 'srv-2',
    title: 'CCTV Security & Access Control Installation',
    category: 'Security and Safety',
    startingPrice: 15000,
    duration: 'Same-Day / 1 Day',
    description: 'Professional cable trunking, camera positioning, remote phone viewing configuration, and biometric punch-clock setup for offices and estates.',
    features: ['Concealed Neat Wiring & Trunking', 'Cloud Storage & Mobile App Setup', '24/7 Remote Monitoring Support'],
  },
  {
    id: 'srv-3',
    title: 'Commercial Air Conditioning & Refrigeration Servicing',
    category: 'Home Appliances',
    startingPrice: 8500,
    duration: '2 - 4 Hours',
    description: 'Deep coil cleaning, refrigerant gas top-up, electrical component testing, and preventative maintenance for split AC units and cold rooms.',
    features: ['Environmentally Safe R410A / R32 Gas', 'Antibacterial Evaporator Deep Wash', 'Performance Certificate Issued'],
  },
];

export const INITIAL_COUPONS: Coupon[] = [
  { code: 'RAGROUP10', discountPercent: 10, minOrder: 5000, isActive: true },
  { code: 'FLASH20', discountPercent: 20, minOrder: 15000, isActive: true },
  { code: 'JAMBO5', discountPercent: 5, minOrder: 1000, isActive: true },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1',
    orderNumber: 'RA-78219',
    customer: {
      name: 'Daniel Kariuki',
      email: 'daniel.kariuki@gmail.com',
      phone: '0712345678',
      county: 'Nairobi',
      town: 'Westlands',
      address: 'Woodvale Grove, Rhapta Road, Apt 4B',
      notes: 'Please call before arrival',
    },
    items: [
      {
        productId: 'prod-elec-1',
        productName: 'Samsung Galaxy S24 Ultra 5G (512GB/12GB RAM) Titanium Gray',
        productImage: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80',
        price: 179999,
        quantity: 1,
        selectedColor: 'Titanium Gray',
      },
    ],
    subtotal: 179999,
    discount: 17999, // 10% coupon
    deliveryFee: 0, // Free delivery
    total: 162000,
    couponCode: 'RAGROUP10',
    paymentMethod: 'mpesa',
    paymentStatus: 'confirmed',
    mpesaReceiptNumber: 'QA92KX719B',
    mpesaPhone: '254712345678',
    deliveryMethod: 'express',
    status: 'out_for_delivery',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    trackingSteps: [
      { status: 'placed', label: 'Order Placed', date: 'Today at 08:30 AM', completed: true, current: false },
      { status: 'confirmed', label: 'Payment Confirmed via M-Pesa (QA92KX719B)', date: 'Today at 08:32 AM', completed: true, current: false },
      { status: 'processing', label: 'Processing & Quality Verification', date: 'Today at 09:15 AM', completed: true, current: false },
      { status: 'packed', label: 'Packed & Barcoded at Nairobi Fulfillment Hub', date: 'Today at 10:45 AM', completed: true, current: false },
      { status: 'shipped', label: 'Dispatched with Courier', date: 'Today at 11:30 AM', completed: true, current: false },
      { status: 'out_for_delivery', label: 'Out for Delivery with Rider (Dennis O.)', date: 'Today at 12:15 PM', completed: true, current: true },
      { status: 'delivered', label: 'Delivered & Signed', date: 'Estimated 2:00 PM', completed: false, current: false },
    ],
  },
];
