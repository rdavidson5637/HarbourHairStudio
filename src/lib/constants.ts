export const SITE = {
  name: "Harbour Hair Studio",
  phone: "028 9000 0003",
  phoneHref: "tel:+442890000003",
  email: "hello@harbourhairstudio.co.uk",
  address: "8 High Street, Carrickfergus BT38 7AF",
  instagram: "https://instagram.com/harbourhairstudio",
  instagramHandle: "@harbourhairstudio",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/book", label: "Book" },
] as const;

export const TRUST_ITEMS = [
  "Walk-ins Welcome",
  "5★ Rated",
  "8 Years in Carrickfergus",
  "Fully Trained Stylists",
  "Free Consultations",
] as const;

export const SERVICE_PREVIEW = [
  {
    icon: "✂️",
    name: "Cuts & Styling",
    description: "From a quick trim to a full restyle",
    price: "£18",
    href: "/services",
  },
  {
    icon: "🎨",
    name: "Colour & Highlights",
    description: "Balayage, ombre, full colour and more",
    price: "£55",
    href: "/services",
  },
  {
    icon: "✨",
    name: "Treatments",
    description: "Nourish and restore your hair",
    price: "£25",
    href: "/services",
  },
  {
    icon: "💐",
    name: "Bridal & Occasions",
    description: "Look your best on your biggest day",
    price: "£80",
    href: "/services",
  },
] as const;

export const WHY_CHOOSE = [
  {
    title: "Experienced Team",
    description:
      "Our stylists have a combined 25 years of experience across the UK and Ireland.",
    icon: "👩‍🎨",
  },
  {
    title: "Premium Products",
    description:
      "We use only the finest Wella and Schwarzkopf Professional products.",
    icon: "💎",
  },
  {
    title: "Personal Service",
    description:
      "Every client gets a consultation before we touch a single strand.",
    icon: "🤝",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Got a balayage done here and I couldn't be happier. Claire is an absolute artist. Booked in again already!",
    name: "Emma D",
    service: "Balayage",
  },
  {
    quote:
      "First time coming here for a gents cut and won't be going anywhere else. Quick, clean, exactly what I asked for.",
    name: "Michael B",
    service: "Gents Cut",
  },
  {
    quote:
      "Had my hair done for my wedding here and it was absolutely perfect. The girls were so calm and professional.",
    name: "Rachel H",
    service: "Bridal Styling",
  },
  {
    quote:
      "The conditioning treatment completely transformed my hair. It was so damaged and now it feels incredible.",
    name: "Lisa T",
    service: "Treatment",
  },
] as const;

export const GALLERY_GRADIENTS = [
  "from-rose-200 via-blush to-pink-100",
  "from-pink-200 via-rose-100 to-blush-light",
  "from-amber-100 via-rose-100 to-pink-200",
  "from-blush via-pink-100 to-rose-200",
  "from-rose-100 via-blush-dark to-pink-200",
  "from-pink-100 via-rose-200 to-blush",
] as const;

export const SERVICE_SECTIONS = [
  {
    title: "Ladies Services",
    items: [
      { name: "Wash, Cut & Blow Dry", price: "£35" },
      { name: "Dry Cut", price: "£25" },
      { name: "Fringe Trim", price: "£8" },
      { name: "Blow Dry only", price: "£22" },
      { name: "Updo / Special Occasion", price: "£45" },
    ],
  },
  {
    title: "Gents Services",
    items: [
      { name: "Gents Cut & Style", price: "£18" },
      { name: "Gents Wash & Cut", price: "£22" },
      { name: "Beard Trim", price: "£10" },
      { name: "Gents Cut & Beard", price: "£28" },
    ],
  },
  {
    title: "Colour Services",
    items: [
      { name: "Full Head Colour", price: "£65" },
      { name: "Half Head Highlights", price: "£60" },
      { name: "Full Head Highlights", price: "£75" },
      { name: "Balayage / Ombre", price: "from £90" },
      { name: "Toner / Gloss", price: "£30" },
      { name: "Colour Correction", price: "Consultation required" },
    ],
  },
  {
    title: "Treatments",
    items: [
      { name: "Olaplex Treatment", price: "£35" },
      { name: "Deep Conditioning Treatment", price: "£25" },
      { name: "Scalp Treatment", price: "£20" },
      { name: "Keratin Smoothing", price: "from £80" },
    ],
  },
  {
    title: "Bridal & Occasions",
    items: [
      { name: "Bridal Hair", price: "from £80" },
      { name: "Bridesmaid Hair", price: "from £55" },
      { name: "Trial Run", price: "£45" },
      { name: "Occasion Updo", price: "£50" },
    ],
  },
] as const;

export const GALLERY_FILTERS = [
  "All",
  "Cuts",
  "Colour",
  "Balayage",
  "Bridal",
  "Treatments",
] as const;

export const GALLERY_ITEMS = [
  { style: "Soft Layers", category: "Cuts", gradient: "from-rose-200 via-blush to-pink-100" },
  { style: "Warm Balayage", category: "Balayage", gradient: "from-amber-100 via-rose-100 to-pink-200" },
  { style: "Rich Brunette", category: "Colour", gradient: "from-pink-200 via-rose-100 to-blush-light" },
  { style: "Classic Updo", category: "Bridal", gradient: "from-blush via-pink-100 to-rose-200" },
  { style: "Precision Fade", category: "Cuts", gradient: "from-rose-100 via-blush-dark to-pink-200" },
  { style: "Honey Highlights", category: "Colour", gradient: "from-pink-100 via-rose-200 to-blush" },
  { style: "Sun-Kissed Ombre", category: "Balayage", gradient: "from-rose-200 via-blush to-pink-100" },
  { style: "Bridal Waves", category: "Bridal", gradient: "from-pink-200 via-rose-100 to-blush-light" },
  { style: "Glossy Finish", category: "Treatments", gradient: "from-amber-100 via-rose-100 to-pink-200" },
  { style: "Textured Bob", category: "Cuts", gradient: "from-blush via-pink-100 to-rose-200" },
  { style: "Platinum Blonde", category: "Colour", gradient: "from-rose-100 via-blush-dark to-pink-200" },
  { style: "Silk Press", category: "Treatments", gradient: "from-pink-100 via-rose-200 to-blush" },
] as const;

export const TEAM = [
  {
    name: "Claire Hannon",
    role: "Owner & Senior Stylist",
    bio: "With over 15 years behind the chair, Claire founded Harbour Hair Studio to bring premium colour and styling to Carrickfergus.",
    speciality: "Colour & Balayage",
    gradient: "from-rose-300 via-pink-200 to-blush",
  },
  {
    name: "Sophie Reid",
    role: "Senior Stylist",
    bio: "Sophie has a keen eye for shape and movement, creating cuts that grow out beautifully and suit your lifestyle.",
    speciality: "Cuts & Styling",
    gradient: "from-pink-200 via-rose-100 to-blush-light",
  },
  {
    name: "Amy Clarke",
    role: "Junior Stylist",
    bio: "Amy specialises in restoring damaged hair with expert treatments and gentle, nourishing care.",
    speciality: "Treatments",
    gradient: "from-amber-100 via-rose-100 to-pink-200",
  },
  {
    name: "Jack Morrow",
    role: "Gents Specialist",
    bio: "Jack delivers sharp, modern gents cuts and expert beard grooming in a relaxed, welcoming atmosphere.",
    speciality: "Cuts & Beard Grooming",
    gradient: "from-blush via-pink-100 to-rose-200",
  },
] as const;

export const VALUES = [
  {
    title: "Your Comfort",
    description:
      "From the moment you walk in, we want you to feel relaxed, heard, and completely at ease.",
  },
  {
    title: "Quality Products",
    description:
      "We invest in professional-grade products because your hair deserves the very best.",
  },
  {
    title: "Ongoing Training",
    description:
      "Our team regularly attends courses and workshops to stay ahead of trends and techniques.",
  },
] as const;

export const BOOKING_SERVICES = [
  "Wash, Cut & Blow Dry",
  "Dry Cut",
  "Fringe Trim",
  "Blow Dry only",
  "Updo / Special Occasion",
  "Gents Cut & Style",
  "Gents Wash & Cut",
  "Beard Trim",
  "Gents Cut & Beard",
  "Full Head Colour",
  "Half Head Highlights",
  "Full Head Highlights",
  "Balayage / Ombre",
  "Toner / Gloss",
  "Colour Correction",
  "Olaplex Treatment",
  "Deep Conditioning Treatment",
  "Scalp Treatment",
  "Keratin Smoothing",
  "Bridal Hair",
  "Bridesmaid Hair",
  "Trial Run",
  "Occasion Updo",
  "Free Consultation",
] as const;

export const BOOKING_TIMES = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
] as const;

export const STYLISTS = ["Any", "Claire", "Sophie", "Amy", "Jack"] as const;
