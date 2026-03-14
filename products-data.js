// 20 demo products across categories
const PRODUCTS = [
  { id: 'p1', title: 'Classic Leather Sneakers', price: 2499, category: 'Footwear', img: 'Img/product 1.jpg', desc: 'Comfortable everyday sneakers crafted from genuine leather.' },
  { id: 'p2', title: 'Minimalist Wristwatch', price: 3999, category: 'Accessories', img: 'Img/product 2.jpg', desc: 'Sleek analog watch with durable strap.' },
  { id: 'p3', title: 'Comfy Cotton T‑Shirt', price: 699, category: 'Clothing', img: 'Img/product 3.jpg', desc: 'Soft, breathable cotton tee for daily wear.' },
  { id: 'p4', title: 'Noise‑Cancelling Headphones', price: 7499, category: 'Electronics', img: 'Img/product 4.jpg', desc: 'Immersive sound with active noise cancellation.' },
  { id: 'p5', title: 'Thermal Bottle', price: 999, category: 'Home & Living', img: 'Img/product 5.jpg', desc: 'Keeps drinks hot or cold for hours.' },
  { id: 'p6', title: 'Running Shorts', price: 899, category: 'Clothing', img: 'Img/product 6.jpg', desc: 'Lightweight shorts designed for performance.' },
  { id: 'p7', title: 'Canvas Tote Bag', price: 599, category: 'Accessories', img: 'Img/product 7.jpg', desc: 'Eco‑friendly tote bag for everyday use.' },
  { id: 'p8', title: 'Portable Power Bank', price: 1299, category: 'Electronics', img: 'Img/product 8.jpg', desc: 'Compact charger for your devices on the go.' },
  { id: 'p9', title: 'Bluetooth Speaker', price: 1699, category: 'Electronics', img: 'Img/product 9.jpg', desc: 'Room‑filling sound in a portable form factor.' },
  { id: 'p10', title: 'Ergonomic Office Chair', price: 8999, category: 'Home & Living', img: 'Img/product 10.jpg', desc: 'Lumbar support and breathable mesh back.' },
  { id: 'p11', title: 'Stainless Steel Cookware Set', price: 3499, category: 'Home & Living', img: 'Img/product 11.jpg', desc: 'Durable, induction‑ready pots and pans.' },
  { id: 'p12', title: 'Yoga Mat (6mm)', price: 1099, category: 'Sports & Fitness', img: 'Img/product 12.jpg', desc: 'Non‑slip, easy‑clean mat for workouts.' },
  { id: 'p13', title: 'Trail Running Shoes', price: 2999, category: 'Footwear', img: 'Img/product 13.jpg', desc: 'Grippy outsoles and supportive fit.' },
  { id: 'p14', title: 'Denim Jacket', price: 2199, category: 'Clothing', img: 'Img/product 14.jpg', desc: 'Timeless style with a modern cut.' },
  { id: 'p15', title: 'Wireless Mouse', price: 899, category: 'Electronics', img: 'Img/product 15.jpg', desc: 'Ergonomic design with long battery life.' },
  { id: 'p16', title: 'Mechanical Keyboard', price: 4299, category: 'Electronics', img: 'Img/product 16.jpg', desc: 'Tactile switches and RGB backlighting.' },
  { id: 'p17', title: 'Scented Candles (Set of 3)', price: 799, category: 'Home & Living', img: 'Img/product 17.jpg', desc: 'Relaxing aromas to unwind your space.' },
  { id: 'p18', title: 'Stainless  Mug', price: 649, category: 'Home & Living', img: 'Img/product 18.jpg', desc: 'Leak‑proof lid and vacuum insulation.' },
  { id: 'p19', title: 'Athletic Hoodie', price: 1799, category: 'Clothing', img: 'Img/product 19.jpg', desc: 'Warm yet breathable hoodie for training.' },
  { id: 'p20', title: 'Leather Wallet', price: 1199, category: 'Accessories', img: 'Img/product 20.jpg', desc: 'Slim profile with RFID protection.' }
];  