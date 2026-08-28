"use strict";

/* ═══════════════════════════════════════════
   ENAT KITCHEN — script.js
   All interactive features
═══════════════════════════════════════════ */

/* ─── DATA ─────────────────────────────────── */

const MENU_DATA = [
  {
    id: 1,
    name: "Doro Wot",
    nameAm: "ዶሮ ወጥ",
    nameOr: "Doro Wot",
    desc: "Ethiopia's national dish. Slow-cooked chicken drumsticks in a rich, deeply spiced berbere sauce with hard-boiled eggs. A festive favourite served on spongy injera.",
    price: 450,
    categories: ["meat", "traditional"],
    popular: true,
    image: "images/doro.jpg",
    ingredients:
      "Chicken, berbere, niter kibbeh, onions, garlic, ginger, hard-boiled eggs, mitmita",
    badge: "🏆 Best Seller",
  },
  {
    id: 2,
    name: "Kitfo",
    nameAm: "ክትፎ",
    nameOr: "Kitfo",
    desc: "Ethiopian-style steak tartare. Premium minced beef seasoned with mitmita spice and niter kibbeh (spiced clarified butter). Served raw (tere), lightly cooked (lebleb), or fully cooked (yebesele).",
    price: 550,
    categories: ["meat", "traditional"],
    popular: true,
    image: "images/kitfo.webp",
    ingredients:
      "Minced premium beef, mitmita, niter kibbeh, kocho, ayib cheese",
    badge: "⭐ Chef's Pick",
  },
  {
    id: 3,
    name: "Beyaynet",
    nameAm: "በያይነቱ",
    nameOr: "Beyaynet",
    desc: "The grand vegetarian feast — a beautiful platter of seven or more plant-based stews served on a large injera. Perfect for fasting days (Tsom) and vegetarians.",
    price: 400,
    categories: ["vegetarian", "traditional"],
    popular: true,
    image: "images/beyayinet.jpg",
    ingredients:
      "Misir, gomen, shiro, atkilt, fosolia, tikil gomen, beetroot salad",
    badge: "🌿 Vegan",
  },
  
  {
    
    id: 4,
    name: "Tibs",
    nameAm: "ጥብስ",
    nameOr: "Tibs",
    desc: "Sautéed cubes of choice beef or lamb with onions, tomatoes, jalapeño, and rosemary. Served sizzling in a clay pot. Light, aromatic, and deeply satisfying.",
    price: 500,
    categories: ["meat"],
    popular: true,
    image:"images/tibs.avif",
    ingredients:
      "Beef or lamb, onions, tomatoes, jalapeño, rosemary, niter kibbeh, awaze",
    badge: "",
  },
  {
    id: 5,
    name: "Shiro Wot",
    nameAm: "ሽሮ ወጥ",
    nameOr: "Shiro Wot",
    desc: "Smooth, creamy chickpea flour stew slow-simmered with berbere and niter kibbeh. A beloved everyday dish that is both comforting and full of complex flavour.",
    price: 300,
    categories: ["vegetarian", "traditional"],
    popular: false,
    image:
      "images/shiro.jpg",
    ingredients:
      "Shiro powder, berbere, niter kibbeh, onions, garlic, tomatoes",
    badge: "🌿 Vegan",
  },
  {
    id: 6,
    name: "Firfir",
    nameAm: "ፍርፍር",
    nameOr: "Firfir",
    desc: "Torn injera pieces tossed with berbere sauce and spiced butter. Can be made with or without meat. A classic Ethiopian breakfast or brunch staple.",
    price: 300,
    categories: ["vegetarian", "traditional"],
    popular: false,
    image:
      "images/firfir.jpg",
    ingredients: "Injera, berbere, niter kibbeh, onions, optional lamb",
    badge: "",
  },
  {
    id: 7,
    name: "Gomen",
    nameAm: "ጎመን",
    nameOr: "Gomen",
    desc: "Ethiopian-style collard greens cooked low and slow with garlic, ginger, onions, and niter kibbeh. A nutritious, earthy side dish perfect for any meal.",
    price: 280,
    categories: ["vegetarian"],
    popular: false,
    image:
      "images/gomen.webp",
    ingredients:
      "Collard greens, garlic, ginger, onions, niter kibbeh, green chili",
    badge: "🌿 Vegan",
  },
  {
    id: 8,
    name: "Misir Wot",
    nameAm: "ምስር ወጥ",
    nameOr: "Misir Wot",
    desc: "Red lentils simmered to velvety perfection in a bold berbere and onion sauce. One of Ethiopia's most beloved dishes — nourishing, spicy, and utterly delicious.",
    price: 280,
    categories: ["vegetarian", "traditional"],
    popular: false,
    image:
      "images/misir wot.jpg",
    ingredients: "Red lentils, berbere, onions, garlic, niter kibbeh, turmeric",
    badge: "🌿 Vegan",
  },
  {
    id: 9,
    name: "Lamb Tibs Special",
    nameAm: "የበግ ጥብስ ስፔሻል",
    nameOr: "Lamb Tibs Special",
    desc: "Premium lamb pieces marinated in house-blend spices, pan-seared with caramelised onions and awaze chili paste. Served with fresh salad and injera.",
    price: 500,
    categories: ["meat"],
    popular: false,
    image:
      "images/lamb tibs.webp",
    ingredients:
      "Lamb shoulder, awaze, onions, tomatoes, jalapeno, spiced butter",
    badge: "🔥 Spicy",
  },

  {
    id: 10,
    name: "Sega Wot",
    nameAm: "ሥጋ ወጥ",
    nameOr: "Foon Foonii",
    desc: "Tender beef simmered in a rich berbere sauce with onions, garlic, ginger, and traditional Ethiopian spices.",
    price: 480,
    categories: ["meat"],
    popular: true,
    image: "images/sega wot.jpg",
    ingredients: "Beef, onions, garlic, ginger, berbere, Ethiopian butter, spices",
    badge: "🔥 Spicy"
},

{
    id: 11,
    name: "Gored Gored",
    nameAm: "ጎረድ ጎረድ",
    nameOr: "Gored Gored",
    desc: "Fresh cubed beef mixed with Ethiopian butter and spicy mitmita for a bold traditional flavor.",
    price: 550,
    categories: ["meat"],
    popular: false,
    image: "images/gored gored.jpg",
    ingredients: "Fresh beef, Ethiopian butter, mitmita, awaze",
    badge: "🌶️ Traditional"
},


  {
    id: 12,
    name: "Ethiopian Coffee",
    nameAm: "የኢትዮጵያ ቡና",
    nameOr: "Buna Itoophiyaa",
    desc: "Single-origin Ethiopian coffee freshly roasted and brewed in the traditional clay jebena. Served black with a pinch of salt or sugar — three rounds included.",
    price: 80,
    categories: ["coffee", "traditional"],
    popular: true,
    image:
      "images/coffee.jpg",
    ingredients: "Single-origin Ethiopian Yirgacheffe or Sidama beans, water",
    badge: "☕ Signature",
  },
  {
    id: 13,
    name: "Macchiato",
    nameAm: "ማኪያቶ",
    nameOr: "Macchiato",
    desc: "Ethiopia's beloved macchiato — a short espresso with just enough steamed milk to soften the edges. Served in a small glass, Addis-style. A daily ritual for millions.",
    price: 100,
    categories: ["coffee"],
    popular: true,
    image:
      "images/machiato.avif",
    ingredients: "Ethiopian espresso, steamed full-fat milk",
    badge: "☕ Popular",
  },

  {
    id: 14,
    name: "Spiced Tea",
    nameAm: "ቅመም ሻይ",
    nameOr: "Shaayii Qe'e",
    desc: "Warm Ethiopian-style tea infused with aromatic spices for a comforting and flavorful drink.",
    price: 80,
    categories: ["drinks", "traditional"],
    popular: false,
    image: "images/spiced tea.jpeg",
    ingredients: "Black tea, cinnamon, cardamom, cloves, sugar",
    badge: "🍵 Favorite",
},
  {
    id: 15,
    name: "Coffee Ceremony",
    nameAm: "የቡና ሥነ ሥርዓት",
    nameOr: "Aadaa Bunaa",
    desc: "The full traditional Ethiopian coffee ceremony. Green beans roasted tableside, hand-ground, slow-brewed in a jebena, and served over three sacred rounds with popcorn and incense.",
    price: 350,
    categories: ["coffee", "traditional"],
    popular: false,
    image:
      "images/coffee ceremony.jpg",
    ingredients: "Green coffee beans, jebena, charcoal, incense, popcorn, kolo",
    badge: "✨ Experience",
  },
{
    id: 16,
    name: "Avocado Smoothie",
    nameAm: "አቮካዶ ስሙዚ",
    nameOr: "Avokaadoo Smoothie",
    desc: "A creamy and refreshing smoothie made with fresh avocado, milk, and a touch of honey.",
    price: 200,
    categories: ["drinks", "modern"],
    popular: true,
    image: "images/Avocado Smoothie.jpg",
    ingredients: "Fresh avocado, milk, honey, ice",
    badge: "🥑 Fresh"
},

  {
    id: 17,
    name: "Tej",
    nameAm: "ጠጅ",
    nameOr: "Tej",
    desc: "Traditional Ethiopian honey wine, brewed with gesho (buckthorn) for a distinctive bitter note. Served chilled in a berele (flask-shaped glass). Slightly sweet, lightly alcoholic.",
    price: 200,
    categories: ["drinks", "traditional"],
    popular: false,
    image:
      "images/tej.jpg",
    ingredients: "Fermented honey, gesho leaves, water, yeast",
    badge: "🍯 Traditional",
  },
  {
    id: 18,
    name: "Fresh Juice",
    nameAm: "የፍራፍሬ ጭማቂ",
    nameOr: "Juusu Firii",
    desc: "Freshly pressed seasonal fruit juice. Choose from avocado, mango, papaya, or the famous Ethiopian layered juice (spris) — mango, avocado, and guava in one tall glass.",
    price: 180,
    categories: ["drinks"],
    popular: false,
    image:
      "images/juice.jpg",
    ingredients: "Fresh avocado, mango, papaya, guava — seasonal selection",
    badge: "🍹 Fresh",
  },

  {
    id: 19,
    name: "Ethiopian Lemonade",
    nameAm: "የኢትዮጵያ ሎሚናዴ",
    nameOr: "Leminada",
    desc: "A refreshing homemade lemonade prepared with fresh lemon, mint, and a little sweetness.",
    price: 150,
    categories: ["drinks", "modern"],
    popular: false,
    image: "images/lomonade.jpg",
    ingredients: "Fresh lemon, mint, water, sugar, ice",
    badge: "🍋 Refreshing"
},

  {
    id: 20,
    name: "Baklava",
    nameAm: "ባቅላቫ",
    nameOr: "Baklava",
    desc: "Crispy layered pastry filled with finely chopped pistachios and walnuts, soaked in golden honey syrup. A sweet finish to any Ethiopian feast.",
    price: 180,
    categories: ["desserts"],
    popular: false,
    image:
      "images/baklava.jpg",
    ingredients:
      "Phyllo pastry, pistachios, walnuts, honey, rose water, butter",
    badge: "🍯 Sweet",
  },

  {
    id: 21,
    name: "Honey Cake",
    nameAm: "የማር ኬክ",
    nameOr: "Keekii Daabboo",
    desc: "A soft and moist cake sweetened with honey and lightly flavored with Ethiopian spices.",
    price: 200,
    categories: ["desserts", "modern"],
    popular: true,
    image: "images/honey cake.jpg",
    ingredients: "Flour, honey, eggs, butter, milk, sugar, spices",
    badge: "🍯 Sweet"
},

{
    id: 22,
    name: "Mango Cheesecake",
    nameAm: "ማንጎ ቺዝኬክ",
    nameOr: "Mango Cheesecake",
    desc: "Creamy cheesecake topped with fresh mango for a smooth, sweet, and refreshing Ethiopian-inspired dessert.",
    price: 250,
    categories: ["desserts", "modern"],
    popular: true,
    image: "images/cheez cake.jpg",
    ingredients: "Cream cheese, mango, biscuits, butter, sugar",
    badge: "✨ Special"
},

{
    id: 23,
    name: "Chocolate Cake",
    nameAm: "ቸኮሌት ኬክ",
    nameOr: "Chocolate Cake",
    desc: "Rich and moist chocolate cake with a smooth chocolate topping, perfect for a sweet finish.",
    price: 220,
    categories: ["desserts", "modern"],
    popular: false,
    image: "images/checolet cake.webp",
    ingredients: "Flour, cocoa, eggs, milk, butter, sugar, chocolate",
    badge: "🍫 Favorite"
},
  {
    id: 24,
    name: "Yemarina Yewotet Dabo",
    nameAm: "የምሪና የወጠት ዳቦ",
    nameOr: "Dabo Aadaa",
    desc: "Traditional Ethiopian honey bread, enriched with spices, honey, and rue. Soft, fragrant, and slightly sweet — best enjoyed with a cup of Ethiopian coffee.",
    price: 180,
    categories: ["desserts", "traditional"],
    popular: false,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
    ingredients:
      "Wheat flour, honey, eggs, niter kibbeh, rue, coriander seeds, black cumin",
    badge: "🍞 Traditional",
  },
{
    id: 25,
    name: "Kolo",
    nameAm: "ቆሎ",
    nameOr: "Qoloo",
    desc: "A crunchy traditional Ethiopian snack made from roasted grains and legumes, perfect with coffee or tea.",
    price: 120,
    categories: ["desserts", "traditional"],
    popular: false,
    image: "images/kolo.jpg",
    ingredients: "Barley, chickpeas, wheat, peanuts, spices",
    badge: "🌾 Traditional"
},

];

const GALLERY_DATA = [
  {
    img: "images/moseb food.jpg",
    caption: "traditional ethiopian food",
  },
  {
    img: "images/kolo.jpg",
    caption: "traditional ethiopian kolo",
  },
  {
    img: "images/kurt.jpg",
    caption: "traditional ethiopian kurt",
  },
  {
    img: "images/dabo.jpg",
    caption: "ethiopian tradtional bread",
  },
  {
    img: "images/tej.jpg",
    caption: "ethiopian traditional drink",
  },
  {
    img: "images/traditional coffee.jpg",
    caption: "Ethiopian traditional drink"
    
  },
  {
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    caption: "Kitfo — Ethiopian Tartare",
  },
  {
    img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&q=80",
    caption: "Fresh Layered Juice (Spris)",
  },
];

const TESTIMONIALS = [
  {
    quote:
      '"Enat Kitchen transported me straight to Addis Ababa. The Doro Wot was the most authentic I have had outside Ethiopia. The coffee ceremony was a beautiful, spiritual experience."',
    name: "Sara M.",
    loc: "Addis Ababa, Ethiopia",
    stars: 5,
    avatar: "https://i.pravatar.cc/100?img=47",
  },
  {
    quote:
      '"The Beyaynetu platter was enormous and absolutely stunning. Seven different stews, all perfectly spiced. My vegetarian friends were blown away. We will be back every week."',
    name: "Liam O'Brien",
    loc: "Dublin, Ireland",
    stars: 5,
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    quote:
      '"ምርጥ ምግብ ቤት! ኤናት ኪቸን ትክክለኛ የኢትዮጵያ ምግብ ያቀርባል። ክትፎው እና ማኪያቶው ምርጥ ናቸው። ቤተሰቤን ሁሌ እዚህ አምጣለሁ።"',
    name: "Dawit Haile",
    loc: "Addis Ababa, Ethiopia",
    stars: 5,
    avatar: "https://i.pravatar.cc/100?img=33",
  },
  {
    quote:
      '"I hosted a business dinner here and it was a massive hit. The staff were warm and knowledgeable, guiding us through every dish. The Kitfo stole the show. Highly recommended."',
    name: "Priya Nair",
    loc: "London, UK",
    stars: 5,
    avatar: "https://i.pravatar.cc/100?img=25",
  },
  {
    quote:
      '"Fantastic ambiance, attentive service, and the food is simply outstanding. The lamb tibs were tender and perfectly spiced. Enat Kitchen sets the gold standard for Ethiopian cuisine."',
    name: "Carlos R.",
    loc: "Toronto, Canada",
    stars: 5,
    avatar: "https://i.pravatar.cc/100?img=68",
  },
];

/* ─── TRANSLATIONS ──────────────────────────── */
const i18n = {
  en: {
    nav_home: "Home",
    nav_menu: "Menu",
    nav_about: "About",
    nav_gallery: "Gallery",
    nav_reservation: "Reservation",
    nav_contact: "Contact",
    hero_sub: "Welcome to Enat Kitchen",
    hero_title: "The Taste of Home,<br><em>Served with Love.</em>",
    hero_desc:
      "Authentic Ethiopian cuisine crafted with generations of tradition, bold spices, and warm hospitality.",
    hero_btn1: "Explore Menu",
    hero_btn2: "Book a Table",
    stat1: "Signature Dishes",
    stat2: "Years Tradition",
    stat3: "Happy Guests",
    pop_tag: "Most Loved",
    pop_title: "Popular Dishes",
    pop_desc:
      "Our guests can't get enough of these beloved Ethiopian classics.",
    menu_tag: "Our Offerings",
    menu_title: "Full Menu",
    menu_desc:
      "From hearty stews to the finest Ethiopian coffee — discover your new favourite.",
    cat_all: "All",
    cat_veg: "Vegetarian",
    cat_meat: "Meat",
    cat_trad: "Traditional",
    cat_coffee: "Coffee",
    cat_drinks: "Drinks",
    cat_desserts: "Desserts",
    no_results: "No dishes found. Try a different search.",
    about_tag: "Our Story",
    about_title: "A Home Away From Home",
    about_p1:
      "Enat Kitchen is a celebration of Ethiopia’s rich flavors, culture, and warm hospitality.At Enat Kitchen, every meal tells a story, and every guest feels at home. <em>Enat</em> means <strong>mother</strong> in Amharic.",
    about_p2:
      "We source spices directly from Ethiopian highlands. Our injera ferments for 3 full days for authentic sourness and texture.",
    af1: "100% Authentic",
    af1d: "Recipes passed down through generations.",
    af2: "Fresh Daily",
    af2d: "Locally sourced, prepared every morning.",
    af3: "Halal Certified",
    af3d: "All meat dishes are fully halal certified.",
    about_cta: "Reserve Your Table",
    badge_est: "Est.",
    cof_tag: "Ethiopian Tradition",
    cof_title: "The Coffee Ceremony",
    cof_desc:
      "Ethiopia is the birthplace of coffee. Our <em>Bunna Mahber</em> ceremony is a ritual of community — freshly roasted beans brewed in a clay <em>jebena</em> over three sacred rounds: <strong>Abol, Tona, and Baraka.</strong>",
    cs1: "Roasting",
    cs1d: "Green beans roasted over open flame.",
    cs2: "Grinding",
    cs2d: "Hand-ground in a wooden mortar.",
    cs3: "Brewing",
    cs3d: "Slow-brewed in the clay jebena.",
    cs4: "Serving",
    cs4d: "Three rounds, each a blessing.",
    cof_cta: "Order Ceremony — 350 ETB",
    gal_tag: "Visual Feast",
    gal_title: "Our Gallery",
    gal_desc: "A glimpse into our kitchen, our culture, and the food we love.",
    rev_tag: "What Guests Say",
    rev_title: "Guest Reviews",
    res_tag: "Book a Table",
    res_title: "Reserve Your Experience",
    res_p:
      "Join us for unforgettable Ethiopian dining. We recommend reservations for weekends and Coffee Ceremony events.",
    rd1: "Address",
    rd2: "Hours",
    rd2v: "Mon–Sun: 7:00 AM – 11:00 PM",
    rd3: "Phone",
    rf_name: "Full Name",
    rf_email: "Email",
    rf_phone: "Phone",
    rf_guests: "Guests",
    rf_date: "Date",
    rf_time: "Time",
    rf_occasion: "Special Occasion",
    rf_notes: "Special Requests",
    rf_submit: "Confirm Reservation",
    con_tag: "Get In Touch",
    con_title: "Contact Us",
    con_desc: "Have a question or feedback? We'd love to hear from you.",
    cc1: "Find Us",
    cc2: "Call Us",
    cc3: "Email Us",
    cc4: "Open Hours",
    cc4v: "Mon–Sun, 7 AM – 11 PM",
    cf_name: "Your Name",
    cf_email: "Your Email",
    cf_subject: "Subject",
    cf_msg: "Message",
    cf_submit: "Send Message",
    foot_tag: "The Taste of Home, Served with Love.",
    foot_quick: "Quick Links",
    foot_dishes: "Signature Dishes",
    foot_news: "Stay Connected",
    foot_news_d: "Get exclusive deals and event invites.",
    foot_sub: "Subscribe",
    cart_title: "Your Order",
    cart_empty: "Your cart is empty",
    cart_browse: "Browse Menu",
    cart_sub: "Subtotal",
    cart_note: "Taxes & delivery calculated at checkout.",
    cart_checkout: "Place Order",
    cart_clear: "Clear Cart",
    m_ing: "Ingredients:",
    m_add: "Add to Cart",
    add_to_cart: "Added to cart",
    removed_from_cart: "Removed from cart",
    fav_added: "Added to favourites",
    fav_removed: "Removed from favourites",
    order_placed: "Order placed! We will contact you soon.",
    cart_cleared: "Cart cleared.",
    res_success: "Reservation confirmed! See you soon.",
    con_success: "Message sent! We will reply shortly.",
    news_success: "Subscribed! Thank you.",
    err_required: "This field is required.",
    err_email: "Please enter a valid email.",
    err_phone: "Please enter a valid phone number.",
    err_date: "Please select a future date.",
    err_guests: "Please select number of guests.",
    err_time: "Please select a time.",
    err_subject: "Please enter a subject.",
    err_message: "Please enter a message.",
  },
  am: {
    nav_home: "መነሻ",
    nav_menu: "ምናለ",
    nav_about: "ስለ እኛ",
    nav_gallery: "ጋለሪ",
    nav_reservation: "ቦታ ያዝ",
    nav_contact: "አግኙን",
    hero_sub: "እንኳን ወደ እናት ኪችን ደህና መጡ",
    hero_title: "የቤት ጣዕም፣<br><em>በፍቅር ቀርቧል።</em>",
    hero_desc: "የትውልድ ወጥ ቅመም ያለው ኢትዮጵያዊ ምግብ — ከልብ ይቀርብልዎታል።",
    hero_btn1: "ምናለ ይመልከቱ",
    hero_btn2: "ቦታ ያዙ",
    stat1: "ልዩ ምግቦች",
    stat2: "የወግ ዓመታት",
    stat3: "ደስተኛ እንግዶች",
    pop_tag: "እጅግ ተወዳጅ",
    pop_title: "ታዋቂ ምግቦች",
    pop_desc: "ደንበኞቻችን ሊቆሙ የማይፈልጉት ምርጥ ምግቦቻችን።",
    menu_tag: "ምናሌያችን",
    menu_title: "ሙሉ ምናለ",
    menu_desc: "ከሀምሳ ወጥ እስከ ምርጥ ቡና — ሁሉም እዚህ ይገኛል።",
    cat_all: "ሁሉም",
    cat_veg: "አትክልት",
    cat_meat: "ሥጋ",
    cat_trad: "ባህላዊ",
    cat_coffee: "ቡና",
    cat_drinks: "መጠጦች",
    cat_desserts: "ጣፋጮች",
    no_results: "ምግብ አልተገኘም። ሌላ ቃል ይፈልጉ።",
    about_tag: "ታሪካችን",
    about_title: "ቤት ከቤት ውጭ",
    about_p1:
      'እናት ኪችን የተወለደው ከምስረታዋ ኤናት ተስፋዬ ልብ ነው። "ኤናት" ማለት <strong>እናት</strong> ማለት ነው።',
    about_p2: "ቅመሞቻችን ቀጥታ ከኢትዮጵያ ደጋዎች ይመጣሉ። እንጀራ ለሙሉ 3 ቀናት ይቦካል።",
    af1: "100% ኦሪጅናል",
    af1d: "ከትውልድ ወደ ትውልድ የተላለፉ የምግብ አዘገጃጀቶች።",
    af2: "ዕለት ተዕለት ትኩስ",
    af2d: "በቦታ ከሚመረቱ ጥሬ ዕቃዎች።",
    af3: "ሃላል",
    af3d: "ሁሉም የሥጋ ምግቦች ሃላል ናቸው።",
    about_cta: "ቦታ ያዙ",
    badge_est: "ዓ.ም",
    cof_tag: "ኢትዮጵያዊ ባህል",
    cof_title: "የቡና ሥነ ሥርዓት",
    cof_desc:
      "ኢትዮጵያ የቡና ትውልድ ቦታ ናት። <em>ቡና ማህበር</em> ሥነ ሥርዓቱ — አቦል፣ ቶና፣ ባረካ — ሦስት ዙር ቡና ይቀርባል።",
    cs1: "መቁሊያ",
    cs1d: "ቡናው ቀጥታ ሲቆላ።",
    cs2: "መፍጫ",
    cs2d: "በእጅ ይፈጫል።",
    cs3: "ማፍያ",
    cs3d: "በጀበና ይፈላል።",
    cs4: "ማቅረቢያ",
    cs4d: "ሦስት ዙር — እያንዳንዱ ቡሩክ ነው።",
    cof_cta: "የቡና ሥነ ሥርዓት ያዙ — 350 ብር",
    gal_tag: "ምስሎቻችን",
    gal_title: "ጋለሪ",
    gal_desc: "ቤታችን፣ ባህላችን እና ምግቦቻችን።",
    rev_tag: "እንግዶቻችን ይናገራሉ",
    rev_title: "ግምገማዎች",
    res_tag: "ቦታ ያዙ",
    res_title: "ልምዳዎን ይያዙ",
    res_p: "ዘጠና ዘጠኝ ተሞክሮ ለማቅረብ ቦታ ያዙ።",
    rd1: "አድራሻ",
    rd2: "የሥራ ሰዓት",
    rd2v: "ሰኞ–እሁድ: ጠዋት 7:00 – ምሽት 11:00",
    rd3: "ስልክ",
    rf_name: "ሙሉ ስም",
    rf_email: "ኢሜይል",
    rf_phone: "ስልክ",
    rf_guests: "እንግዶች",
    rf_date: "ቀን",
    rf_time: "ሰዓት",
    rf_occasion: "ልዩ አጋጣሚ",
    rf_notes: "ልዩ ጥያቄዎች",
    rf_submit: "ቦታ አረጋግጥ",
    con_tag: "ያነጋግሩን",
    con_title: "ያግኙን",
    con_desc: "ጥያቄ አለዎ? እናናግራለን።",
    cc1: "ያግኙን",
    cc2: "ይደውሉ",
    cc3: "ኢሜይል ይላኩ",
    cc4: "የሥራ ሰዓቶች",
    cc4v: "ሰኞ–እሁድ፣ ጠዋት 7 – ምሽት 11",
    cf_name: "ስምዎ",
    cf_email: "ኢሜይልዎ",
    cf_subject: "ርዕስ",
    cf_msg: "መልዕክት",
    cf_submit: "ልኩ",
    foot_tag: "የቤት ጣዕም፣ በፍቅር ቀርቧል።",
    foot_quick: "ፈጣን አገናኞች",
    foot_dishes: "ልዩ ምግቦች",
    foot_news: "ከኛ ጋር ቆዩ",
    foot_news_d: "ልዩ ቅናሾች ያግኙ።",
    foot_sub: "ይመዝገቡ",
    cart_title: "ትዕዛዝዎ",
    cart_empty: "ቅርጫቱ ባዶ ነው",
    cart_browse: "ምናሌ ይመልከቱ",
    cart_sub: "ድምር",
    cart_note: "ታክስ በቼክዋውት ይሰላል።",
    cart_checkout: "ትዕዛዝ ያስቀምጡ",
    cart_clear: "አጽዱ",
    m_ing: "ቅርጫቶች:",
    m_add: "ወደ ቅርጫት ጨምሩ",
    add_to_cart: "ወደ ቅርጫት ተጨምሯል",
    removed_from_cart: "ተወግዷል",
    fav_added: "ወደ ተወዳጆች ተጨምሯል",
    fav_removed: "ከተወዳጆች ተወግዷል",
    order_placed: "ትዕዛዝ ተቀብሏል! በቅርቡ እናነጋግርዎታለን።",
    cart_cleared: "ቅርጫቱ ጸድቷል።",
    res_success: "ቦታ ተይዟል! ቶሎ እናናግርዎታለን።",
    con_success: "መልዕክቱ ተልኳል!",
    news_success: "ምዝገባ ተጠናቅቋል!",
    err_required: "ይህ ሜዳ ያስፈልጋል።",
    err_email: "ትክክለኛ ኢሜይል ያስፈልጋል።",
    err_phone: "ትክክለኛ ስልክ ያስፈልጋል።",
    err_date: "ወደፊት ቀን ይምረጡ።",
    err_guests: "ቁጥር ያስፈልጋል።",
    err_time: "ሰዓት ያስፈልጋል።",
    err_subject: "ርዕስ ያስፈልጋል።",
    err_message: "መልዕክት ያስፈልጋል።",
  },
  or: {
    nav_home: "Mana",
    nav_menu: "Sarara",
    nav_about: "Waa'ee Keenya",
    nav_gallery: "Gaallarii",
    nav_reservation: "Bakka Qabadhu",
    nav_contact: "Nu Quunnamaa",
    hero_sub: "Baga Nagaan Gara Enat Kitchen Dhuftan",
    hero_title: "Dhandhamni Manaa,<br><em>Jaalalaaniin Dhiyaate.</em>",
    hero_desc:
      "Nyaata Itoophiyaa dhugaa — aadaaa fi qilleensa of keessaa qabu.",
    hero_btn1: "Sarara Ilaali",
    hero_btn2: "Bakka Qabadhu",
    stat1: "Nyaata Addaa",
    stat2: "Waggaa Aadaa",
    stat3: "Keessummaa Gammadan",
    pop_tag: "Baay'ee Jaallatamoo",
    pop_title: "Nyaata Beekamoo",
    pop_desc: "Nyaatonni kuun itti deebi'uuf hawwisiisoo dha.",
    menu_tag: "Dhiyeessaa Keenya",
    menu_title: "Sarara Guutuu",
    menu_desc:
      "Maraqaa cimaa hanga bunaa Itoophiyaa — hundumtuu asitti argama.",
    cat_all: "Hundumaa",
    cat_veg: "Kuduraa",
    cat_meat: "Foon",
    cat_trad: "Aadaa",
    cat_coffee: "Bunaa",
    cat_drinks: "Dhugaatii",
    cat_desserts: "Mi'aa Dhamaa",
    no_results: "Nyaatni hin argamne. Jecha biraa yaali.",
    about_tag: "Seenaa Keenya",
    about_title: "Mana Alaan Mana",
    about_p1:
      'Enat Kitchen garaa dhaabbattuu keenya Enat Tesfaye keessaa dhalate. "Enat" jechuun <strong>haadha</strong> jechuudha.',
    about_p2:
      "Qilleensi keenya kallattiin ol'aanaa Itoophiyaa irraa dhufa. Injeeraan guyyaa 3 guutuu oomishama.",
    af1: "100% Dhugaa",
    af1d: "Galmeewwan dhaloota irraa dhaloota.",
    af2: "Guyyuu Haaraa",
    af2d: "Bakka irraa argamee guyyuu qophaa'a.",
    af3: "Haalaala",
    af3d: "Nyaata foon hundi haalaala.",
    about_cta: "Bakka Qabadhu",
    badge_est: "Hundee.",
    cof_tag: "Aadaa Itoophiyaa",
    cof_title: "Sirna Bunaa",
    cof_desc:
      "Itoophiyaan dhalota bunaa ti. Sirna <em>Bunaa Mahber</em> — Abol, Tona, Baraka — walitti dhufeenya fi kabajaa agarsiisa.",
    cs1: "Bokkisuu",
    cs1d: "Bunni ibiddaan bokkifama.",
    cs2: "Xaxxuu",
    cs2d: "Harka ittiin xaxxama.",
    cs3: "Danfisuu",
    cs3d: "Jebeenaa irratti danfifama.",
    cs4: "Dhiyeessuu",
    cs4d: "Yeroo sadii dhiyaata.",
    cof_cta: "Sirna Bunaa — 350 ETB",
    gal_tag: "Mul'ata",
    gal_title: "Gaallariinkeenya",
    gal_desc: "Cubbuukeenya, aadaa fi nyaata keenya ilaali.",
    rev_tag: "Keessummoonni Maal Jedhu",
    rev_title: "Gilgaala Keessummaa",
    res_tag: "Bakka Qabadhu",
    res_title: "Muuxannoo Kee Qabadhu",
    res_p: "Muuxannoo nyaata Itoophiyaa hin daganneetiif bakka qabadhu.",
    rd1: "Teessoo",
    rd2: "Sa'aatii Hojii",
    rd2v: "Wiixata–Dilbata: 7:00 WB – 11:00 WO",
    rd3: "Bilbila",
    rf_name: "Maqaa Guutuu",
    rf_email: "Imeelii",
    rf_phone: "Bilbila",
    rf_guests: "Keessummaa",
    rf_date: "Guyyaa",
    rf_time: "Sa'aatii",
    rf_occasion: "Ayyaana Addaa",
    rf_notes: "Gaaffii Addaa",
    rf_submit: "Bakka Mirkaneessi",
    con_tag: "Nu Quunnamaa",
    con_title: "Nu Quunnamaa",
    con_desc: "Gaaffii qabdaa? Nu barbaadi.",
    cc1: "Nu Argadhu",
    cc2: "Nu Bilbili",
    cc3: "Imeelii Ergii",
    cc4: "Sa'aatii Baniinsa",
    cc4v: "Wiixata–Dilbata, 7 WB – 11 WO",
    cf_name: "Maqaa Kee",
    cf_email: "Imeelii Kee",
    cf_subject: "Mata Duree",
    cf_msg: "Ergaa",
    cf_submit: "Ergii",
    foot_tag: "Dhandhamni Manaa, Jaalalaaniin Dhiyaate.",
    foot_quick: "Liinki Ariifataaf",
    foot_dishes: "Nyaata Addaa",
    foot_news: "Nu Waliin Itti Fufii",
    foot_news_d: "Qusannaa addaa fi waamicha argadhu.",
    foot_sub: "Galmaa'i",
    cart_title: "Ajaja Kee",
    cart_empty: "Kaadhimaan duwwaadha",
    cart_browse: "Sarara Ilaali",
    cart_sub: "Walii Galaa",
    cart_note: "Taaksii baasii irratti herregama.",
    cart_checkout: "Ajaja Kaa'i",
    cart_clear: "Dhiisi",
    m_ing: "Qabiyyeelee:",
    m_add: "Kaadhimaa Irraa Dabali",
    add_to_cart: "Kaadhimaa irraa dabalame",
    removed_from_cart: "Haqame",
    fav_added: "Jaallatamooта dabalame",
    fav_removed: "Jaallatamoo keessaa haqame",
    order_placed: "Ajajni fudhataме! Dafnee si quunnama.",
    cart_cleared: "Kaadhimaan qulqulleeffame.",
    res_success: "Bakka qabatame! Dafnee si quunnama.",
    con_success: "Ergaan ergame!",
    news_success: "Galmaa'insi xumurame!",
    err_required: "Dirreen kun barbaachisaa dha.",
    err_email: "Imeelii sirrii galchi.",
    err_phone: "Lakkoofsa bilbilaa sirrii galchi.",
    err_date: "Guyyaa fuulduraa filadhu.",
    err_guests: "Lakkoofsa filadhu.",
    err_time: "Sa'aatii filadhu.",
    err_subject: "Mata duree galchi.",
    err_message: "Ergaa galchi.",
  },
};

/* ─── STATE ─────────────────────────────────── */
let cart = JSON.parse(localStorage.getItem("enat_cart") || "[]");
let favs = JSON.parse(localStorage.getItem("enat_favs") || "[]");
let currentLang = localStorage.getItem("enat_lang") || "en";
let currentTheme = localStorage.getItem("enat_theme") || "light";
let currentFilter = "all";
let searchQuery = "";
let sliderIndex = 0;
let sliderTimer;
let currentModalItem = null;
let modalQty = 1;
let lightboxIndex = 0;

/* ─── HELPERS ────────────────────────────────── */
const $ = (id) => document.getElementById(id);
const $$ = (sel) => document.querySelectorAll(sel);

function t(key) {
  return i18n[currentLang][key] || i18n.en[key] || key;
}

function toast(msg, type = "success") {
  const container = $("toast-container");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  const icons = { success: "✅", error: "❌", info: "ℹ️", warning: "⚠️" };
  el.innerHTML = `<span>${icons[type] || "✅"}</span><span>${msg}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add("fadeout");
    setTimeout(() => el.remove(), 400);
  }, 3000);
}

function saveCart() {
  localStorage.setItem("enat_cart", JSON.stringify(cart));
}
function saveFavs() {
  localStorage.setItem("enat_favs", JSON.stringify(favs));
}

/* ─── THEME ──────────────────────────────────── */
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  $("theme-toggle").textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("enat_theme", theme);
}

$("theme-toggle").addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

applyTheme(currentTheme);

/* ─── LANGUAGE ───────────────────────────────── */
function applyLang(lang) {
  currentLang = lang;
  document.documentElement.setAttribute("data-lang", lang);
  localStorage.setItem("enat_lang", lang);

  $$(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  $$("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (val) el.innerHTML = val;
  });

  // Reload dynamic sections so names/labels update
  renderMenuGrid();
  renderPopular();
}

$$(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

/* ─── NAVBAR ─────────────────────────────────── */
const navbar = $("navbar");
const hamburger = $("hamburger");
const navLinks = $("nav-links");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
  $("scroll-top").classList.toggle("visible", window.scrollY > 400);
});

hamburger.addEventListener("click", () => {
  const open = hamburger.classList.toggle("open");
  navLinks.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open);
});

// Close mobile menu on link click
$$(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", false);
  });
});

// Active nav link on scroll
const sections = [
  "home",
  "popular",
  "menu",
  "about",
  "coffee",
  "gallery",
  "reviews",
  "reservation",
  "contact",
];
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        $$(".nav-link").forEach((l) => l.classList.remove("active"));
        const link = document.querySelector(
          `.nav-link[href="#${e.target.id}"]`,
        );
        if (link) link.classList.add("active");
      }
    });
  },
  { threshold: 0.4, rootMargin: `-${72}px 0px 0px 0px` },
);

sections.forEach((id) => {
  const el = document.getElementById(id);
  if (el) navObserver.observe(el);
});

/* ─── SCROLL TO TOP ──────────────────────────── */
$("scroll-top").addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);

/* ─── SCROLL REVEAL ──────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);

function observeReveal() {
  $$(".reveal, .reveal-left, .reveal-right").forEach((el) =>
    revealObserver.observe(el),
  );
}

/* ─── POPULAR DISHES ────────────────────────── */
function renderPopular() {
  const grid = $("popular-grid");
  if (!grid) return;
  const popular = MENU_DATA.filter((d) => d.popular);
  grid.innerHTML = popular.map((item) => buildPopCard(item)).join("");
  attachCardEvents(grid);
  observeReveal();
}

function buildPopCard(item) {
  const isFav = favs.includes(item.id);
  const name =
    currentLang === "am"
      ? item.nameAm
      : currentLang === "or"
        ? item.nameOr
        : item.name;
  return `
  <div class="pop-card reveal" data-id="${item.id}">
    <div class="pop-card-img" style="background-image:url('${item.image}')">
      ${item.badge ? `<span class="pop-card-badge">${item.badge}</span>` : ""}
      <button class="pop-card-fav ${isFav ? "active" : ""}" data-fav="${item.id}" aria-label="Favourite">
        ${isFav ? "❤️" : "🤍"}
      </button>
    </div>
    <div class="pop-card-body">
      <h4>${name}</h4>
      <p>${item.desc.substring(0, 80)}…</p>
      <div class="pop-card-footer">
        <span class="pop-price">${item.price} ETB</span>
        <button class="add-btn" data-id="${item.id}" aria-label="Add to cart">+</button>
      </div>
    </div>
  </div>`;
}

/* ─── MENU GRID ─────────────────────────────── */
function getFilteredItems() {
  return MENU_DATA.filter((item) => {
    const matchCat =
      currentFilter === "all" || item.categories.includes(currentFilter);
    const q = searchQuery.toLowerCase();
    const name = (
      currentLang === "am"
        ? item.nameAm
        : currentLang === "or"
          ? item.nameOr
          : item.name
    ).toLowerCase();
    const matchQ =
      !q || name.includes(q) || item.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
}

function renderMenuGrid() {
  const grid = $("menu-grid");
  const noRes = $("no-results");
  if (!grid) return;
  const items = getFilteredItems();
  noRes.classList.toggle("hidden", items.length > 0);
  grid.innerHTML = items.map((item, i) => buildMenuCard(item, i)).join("");
  attachCardEvents(grid);
  observeReveal();
}

function buildMenuCard(item, i) {
  const isFav = favs.includes(item.id);
  const name =
    currentLang === "am"
      ? item.nameAm
      : currentLang === "or"
        ? item.nameOr
        : item.name;
  const catTags = item.categories
    .map((c) => `<span class="cat-tag ${c}">${c}</span>`)
    .join("");
  return `
  <div class="menu-card" style="animation-delay:${i * 0.06}s">
    <div class="menu-card-img" style="background-image:url('${item.image}')" data-open="${item.id}">
      <div class="menu-card-cats">${catTags}</div>
      <div class="menu-card-overlay"><span class="view-details">View Details</span></div>
    </div>
    <div class="menu-card-body">
      <h4 data-open="${item.id}">${name}</h4>
      <p>${item.desc.substring(0, 90)}…</p>
      <div class="menu-card-foot">
        <span class="m-price">${item.price} ETB</span>
        <div class="card-actions">
          <button class="fav-btn-sm ${isFav ? "active" : ""}" data-fav="${item.id}" aria-label="Favourite">${isFav ? "❤️" : "🤍"}</button>
          <button class="add-btn" data-id="${item.id}" aria-label="Add to cart">+</button>
        </div>
      </div>
    </div>
  </div>`;
}

function attachCardEvents(container) {
  // Open modal
  container.querySelectorAll("[data-open]").forEach((el) => {
    el.addEventListener("click", () => openModal(parseInt(el.dataset.open)));
  });
  // Add to cart
  container.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(parseInt(btn.dataset.id));
    });
  });
  // Favourite
  container.querySelectorAll("[data-fav]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFav(parseInt(btn.dataset.fav));
    });
  });
}

// Filter tabs
$$(".ftab").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$(".ftab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.cat;
    renderMenuGrid();
  });
});

// Search
const searchInput = $("menu-search");
const searchClear = $("search-clear");

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value.trim();
  searchClear.classList.toggle("visible", searchQuery.length > 0);
  renderMenuGrid();
});
searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  searchClear.classList.remove("visible");
  renderMenuGrid();
});

/* ─── CART ────────────────────────────────────── */
function addToCart(id, qty = 1) {
  const item = MENU_DATA.find((d) => d.id === id);
  if (!item) return;
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty });
  }
  saveCart();
  updateCartUI();
  animateCartBadge();
  toast(`${item.name} — ${t("add_to_cart")}`, "success");
}

function removeFromCart(id) {
  const item = MENU_DATA.find((d) => d.id === id);
  cart = cart.filter((c) => c.id !== id);
  saveCart();
  updateCartUI();
  if (item) toast(`${item.name} — ${t("removed_from_cart")}`, "info");
}

function changeQty(id, delta) {
  const entry = cart.find((c) => c.id === id);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  updateCartUI();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  toast(t("cart_cleared"), "info");
}

function getCartTotal() {
  return cart.reduce((sum, c) => {
    const item = MENU_DATA.find((d) => d.id === c.id);
    return sum + (item ? item.price * c.qty : 0);
  }, 0);
}

function getCartCount() {
  return cart.reduce((sum, c) => sum + c.qty, 0);
}

function updateCartUI() {
  const count = getCartCount();
  const total = getCartTotal();
  $("cart-badge").textContent = count;
  $("cart-sub-val").textContent = `${total.toLocaleString()} ETB`;

  const emptyState = $("cart-empty-state");
  const itemsList = $("cart-items-list");
  const cartFt = $("cart-ft");

  if (cart.length === 0) {
    emptyState.style.display = "flex";
    itemsList.innerHTML = "";
    cartFt.style.display = "none";
  } else {
    emptyState.style.display = "none";
    cartFt.style.display = "block";
    itemsList.innerHTML = cart
      .map((c) => {
        const item = MENU_DATA.find((d) => d.id === c.id);
        if (!item) return "";
        const name =
          currentLang === "am"
            ? item.nameAm
            : currentLang === "or"
              ? item.nameOr
              : item.name;
        return `
      <div class="cart-item" data-cid="${item.id}">
        <div class="ci-img" style="background-image:url('${item.image}')"></div>
        <div class="ci-info">
          <div class="ci-name">${name}</div>
          <div class="ci-price">${(item.price * c.qty).toLocaleString()} ETB</div>
        </div>
        <div class="ci-qty">
          <button onclick="changeQty(${item.id},-1)">−</button>
          <span>${c.qty}</span>
          <button onclick="changeQty(${item.id},1)">+</button>
        </div>
        <button class="ci-remove" onclick="removeFromCart(${item.id})" aria-label="Remove">✕</button>
      </div>`;
      })
      .join("");
  }
}

function animateCartBadge() {
  const badge = $("cart-badge");
  badge.style.transform = "scale(1.5)";
  setTimeout(() => (badge.style.transform = "scale(1)"), 200);
}

// Cart open/close
$("cart-btn").addEventListener("click", openCart);
$("cart-close").addEventListener("click", closeCart);
$("cart-overlay").addEventListener("click", closeCart);

function openCart() {
  $("cart-overlay").classList.add("open");
  $("cart-sidebar").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  $("cart-overlay").classList.remove("open");
  $("cart-sidebar").classList.remove("open");
  document.body.style.overflow = "";
}

$("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) return;
  toast(t("order_placed"), "success");
  clearCart();
  closeCart();
});
$("clear-cart-btn").addEventListener("click", clearCart);

// Close cart when browse menu link clicked
$("cart-browse-btn") &&
  $("cart-browse-btn").addEventListener("click", closeCart);

/* ─── FAVOURITES ─────────────────────────────── */
function toggleFav(id) {
  const idx = favs.indexOf(id);
  if (idx === -1) {
    favs.push(id);
    toast(t("fav_added"), "info");
  } else {
    favs.splice(idx, 1);
    toast(t("fav_removed"), "info");
  }
  saveFavs();
  // Update all fav buttons on page
  $$(`[data-fav="${id}"]`).forEach((btn) => {
    const active = favs.includes(id);
    btn.classList.toggle("active", active);
    btn.textContent = active ? "❤️" : "🤍";
  });
  // Update modal fav btn if open
  if (currentModalItem && currentModalItem.id === id) {
    const mfav = $("m-fav");
    mfav.classList.toggle("active", favs.includes(id));
    mfav.textContent = favs.includes(id) ? "❤️" : "♡";
  }
}

/* ─── FOOD MODAL ─────────────────────────────── */
function openModal(id) {
  const item = MENU_DATA.find((d) => d.id === id);
  if (!item) return;
  currentModalItem = item;
  modalQty = 1;

  const name =
    currentLang === "am"
      ? item.nameAm
      : currentLang === "or"
        ? item.nameOr
        : item.name;

  $("modal-hero").style.backgroundImage = `url('${item.image}')`;
  $("m-name").textContent = name;
  $("m-price").textContent = `${item.price} ETB`;
  $("m-desc").textContent = item.desc;
  $("m-ing").textContent = item.ingredients;
  $("m-cats").innerHTML = item.categories
    .map((c) => `<span class="cat-tag ${c}">${c}</span>`)
    .join("");
  $("m-qty").textContent = modalQty;

  const mfav = $("m-fav");
  const isFav = favs.includes(id);
  mfav.classList.toggle("active", isFav);
  mfav.textContent = isFav ? "❤️" : "♡";

  $("modal-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  $("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
  currentModalItem = null;
}

$("modal-close").addEventListener("click", closeModal);
$("modal-overlay").addEventListener("click", (e) => {
  if (e.target === $("modal-overlay")) closeModal();
});

$("m-minus").addEventListener("click", () => {
  if (modalQty > 1) {
    modalQty--;
    $("m-qty").textContent = modalQty;
  }
});
$("m-plus").addEventListener("click", () => {
  modalQty++;
  $("m-qty").textContent = modalQty;
});
$("m-add-cart").addEventListener("click", () => {
  if (!currentModalItem) return;
  addToCart(currentModalItem.id, modalQty);
  closeModal();
});
$("m-fav").addEventListener("click", () => {
  if (!currentModalItem) return;
  toggleFav(currentModalItem.id);
});

/* ─── GALLERY ────────────────────────────────── */
function renderGallery() {
  const grid = $("gallery-grid");
  if (!grid) return;
  grid.innerHTML = GALLERY_DATA.map(
    (g, i) => `
    <div class="g-item reveal" style="background-image:url('${g.img}')" data-lb="${i}">
      <div class="g-overlay"><span>🔍</span></div>
      <div class="g-caption">${g.caption}</div>
    </div>`,
  ).join("");

  grid.querySelectorAll(".g-item").forEach((el) => {
    el.addEventListener("click", () => openLightbox(parseInt(el.dataset.lb)));
  });
  observeReveal();
}

/* ─── LIGHTBOX ───────────────────────────────── */
function openLightbox(idx) {
  lightboxIndex = idx;
  showLightboxSlide();
  $("lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  $("lightbox").classList.remove("open");
  document.body.style.overflow = "";
}
function showLightboxSlide() {
  const g = GALLERY_DATA[lightboxIndex];
  $("lb-img").style.backgroundImage = `url('${g.img}')`;
  $("lb-img").style.width = "80vw";
  $("lb-img").style.height = "65vh";
  $("lb-cap").textContent = g.caption;
}

$("lb-close").addEventListener("click", closeLightbox);
$("lightbox").addEventListener("click", (e) => {
  if (e.target === $("lightbox")) closeLightbox();
});
$("lb-prev").addEventListener("click", () => {
  lightboxIndex =
    (lightboxIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length;
  showLightboxSlide();
});
$("lb-next").addEventListener("click", () => {
  lightboxIndex = (lightboxIndex + 1) % GALLERY_DATA.length;
  showLightboxSlide();
});

/* ─── TESTIMONIALS SLIDER ────────────────────── */
function renderTestimonials() {
  const track = $("slider-track");
  const dots = $("sl-dots");
  if (!track) return;

  track.innerHTML = TESTIMONIALS.map(
    (t) => `
    <div class="testimonial">
      <div class="t-stars">${"★".repeat(t.stars)}</div>
      <p class="t-quote">${t.quote}</p>
      <div class="t-author">
        <div class="t-avatar" style="background-image:url('${t.avatar}')"></div>
        <div>
          <div class="t-name">${t.name}</div>
          <div class="t-loc">${t.loc}</div>
        </div>
      </div>
    </div>`,
  ).join("");

  dots.innerHTML = TESTIMONIALS.map(
    (_, i) =>
      `<button class="sl-dot ${i === 0 ? "active" : ""}" data-idx="${i}" aria-label="Review ${i + 1}"></button>`,
  ).join("");

  dots.querySelectorAll(".sl-dot").forEach((dot) => {
    dot.addEventListener("click", () => goToSlide(parseInt(dot.dataset.idx)));
  });

  startSliderAuto();
}

function goToSlide(idx) {
  sliderIndex = idx;
  $("slider-track").style.transform = `translateX(-${idx * 100}%)`;
  $$(".sl-dot").forEach((d, i) => d.classList.toggle("active", i === idx));
}

function nextSlide() {
  goToSlide((sliderIndex + 1) % TESTIMONIALS.length);
}
function prevSlide() {
  goToSlide((sliderIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
}

function startSliderAuto() {
  clearInterval(sliderTimer);
  sliderTimer = setInterval(nextSlide, 5000);
}

$("sl-next").addEventListener("click", () => {
  nextSlide();
  startSliderAuto();
});
$("sl-prev").addEventListener("click", () => {
  prevSlide();
  startSliderAuto();
});

/* ─── RESERVATION FORM ───────────────────────── */
function setFieldError(id, msg) {
  const el = document.getElementById(id);
  const errEl = document.getElementById("e-" + id);
  if (!el || !errEl) return;
  if (msg) {
    el.classList.add("invalid");
    errEl.textContent = msg;
  } else {
    el.classList.remove("invalid");
    errEl.textContent = "";
  }
}

function validateEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}
function validatePhone(v) {
  return /^[+\d\s\-()]{7,20}$/.test(v);
}

$("res-form").addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;
  const name = $("rf-name").value.trim();
  const email = $("rf-email").value.trim();
  const phone = $("rf-phone").value.trim();
  const guests = $("rf-guests").value;
  const date = $("rf-date").value;
  const time = $("rf-time").value;

  if (!name) {
    setFieldError("rf-name", t("err_required"));
    valid = false;
  } else setFieldError("rf-name", "");

  if (!validateEmail(email)) {
    setFieldError("rf-email", t("err_email"));
    valid = false;
  } else setFieldError("rf-email", "");

  if (!validatePhone(phone)) {
    setFieldError("rf-phone", t("err_phone"));
    valid = false;
  } else setFieldError("rf-phone", "");

  if (!guests) {
    setFieldError("rf-guests", t("err_guests"));
    valid = false;
  } else setFieldError("rf-guests", "");

  if (!date || new Date(date) < new Date(new Date().toDateString())) {
    setFieldError("rf-date", t("err_date"));
    valid = false;
  } else {
    setFieldError("rf-date", "");
  }

  if (!time) {
    setFieldError("rf-time", t("err_time"));
    valid = false;
  } else setFieldError("rf-time", "");

  if (valid) {
    toast(t("res_success"), "success");
    $("res-form").reset();
  }
});

// Live validation clear
["rf-name", "rf-email", "rf-phone", "rf-guests", "rf-date", "rf-time"].forEach(
  (id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", () => setFieldError(id, ""));
  },
);

/* ─── CONTACT FORM ───────────────────────────── */
$("con-form").addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;
  const name = $("cf-name").value.trim();
  const email = $("cf-email").value.trim();
  const subject = $("cf-subject").value.trim();
  const msg = $("cf-msg").value.trim();

  if (!name) {
    setFieldError("cf-name", t("err_required"));
    valid = false;
  } else setFieldError("cf-name", "");
  if (!validateEmail(email)) {
    setFieldError("cf-email", t("err_email"));
    valid = false;
  } else setFieldError("cf-email", "");
  if (!subject) {
    setFieldError("cf-subject", t("err_subject"));
    valid = false;
  } else setFieldError("cf-subject", "");
  if (!msg) {
    setFieldError("cf-msg", t("err_message"));
    valid = false;
  } else setFieldError("cf-msg", "");

  if (valid) {
    toast(t("con_success"), "success");
    $("con-form").reset();
  }
});

["cf-name", "cf-email", "cf-subject", "cf-msg"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("input", () => setFieldError(id, ""));
});

/* ─── NEWSLETTER ─────────────────────────────── */
$("news-form").addEventListener("submit", (e) => {
  e.preventDefault();
  toast(t("news_success"), "success");
  $("news-form").reset();
});

/* ─── SET MIN DATE ────────────────────────────── */
const dateInput = $("rf-date");
if (dateInput) {
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
}

/* ─── KEYBOARD NAV ────────────────────────────── */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeLightbox();
    closeCart();
  }
  if ($("lightbox").classList.contains("open")) {
    if (e.key === "ArrowLeft") {
      lightboxIndex =
        (lightboxIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length;
      showLightboxSlide();
    }
    if (e.key === "ArrowRight") {
      lightboxIndex = (lightboxIndex + 1) % GALLERY_DATA.length;
      showLightboxSlide();
    }
  }
  if ($("slider-track") && !$("modal-overlay").classList.contains("open")) {
    if (e.key === "ArrowLeft") {
      prevSlide();
      startSliderAuto();
    }
    if (e.key === "ArrowRight") {
      nextSlide();
      startSliderAuto();
    }
  }
});

/* ─── SMOOTH SCROLL for anchor links ────────── */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ─── INIT ───────────────────────────────────── */
function init() {
  applyLang(currentLang);
  renderPopular();
  renderMenuGrid();
  renderGallery();
  renderTestimonials();
  updateCartUI();
  observeReveal();
}

init();
