// ===== MOCK DATA =====
const SPACES = [
  {
    id: 1, name: "Le Grand Loft", type: "loft", emoji: "🏙️",
    address: "Paris 11ème", capacity: 80, price: 150,
    area: 200, rating: 4.8, reviews: 24,
    description: "Superbe loft en brique apparentée, lumière naturelle exceptionnelle. Idéal pour événements privés, shootings, team-buildings.",
    amenities: ["WiFi", "Sono", "Cuisine", "Climatisation"],
    active: true
  },
  {
    id: 2, name: "Jardin Secret", type: "jardin", emoji: "🌿",
    address: "Lyon 6ème", capacity: 120, price: 80,
    area: 400, rating: 4.9, reviews: 41,
    description: "Magnifique jardin privé en plein cœur de Lyon. Pergola, fontaine, lumières féériques incl. Parfait pour mariages et célébrations.",
    amenities: ["Parking", "Bar", "Sono"],
    active: true
  },
  {
    id: 3, name: "Salle des Fêtes de la Croix", type: "salle", emoji: "🏛️",
    address: "Bordeaux Centre", capacity: 200, price: 120,
    area: 350, rating: 4.6, reviews: 18,
    description: "Salle classée avec parquet Louis XIII, lustres en cristal. Ambiance aristocratique pour vos réceptions inoubliables.",
    amenities: ["WiFi", "Parking", "Cuisine", "Bar", "Climatisation"],
    active: true
  },
  {
    id: 4, name: "Rooftop Panorama", type: "rooftop", emoji: "🌇",
    address: "Marseille 7ème", capacity: 60, price: 200,
    area: 180, rating: 5.0, reviews: 9,
    description: "Vue imprenable sur la Méditerranée depuis ce rooftop exclusif. Cocktails et couchers de soleil garantis.",
    amenities: ["WiFi", "Bar", "Sono", "Climatisation"],
    active: true
  },
  {
    id: 5, name: "L'Atelier Créatif", type: "loft", emoji: "🎨",
    address: "Toulouse Capitole", capacity: 40, price: 90,
    area: 120, rating: 4.7, reviews: 32,
    description: "Ancien atelier d'artiste transformé en espace événementiel. Murs blancs, parquet, grande fenêtre ateliers.",
    amenities: ["WiFi", "Sono", "Climatisation"],
    active: true
  },
  {
    id: 6, name: "Le Mas Provençal", type: "jardin", emoji: "🏡",
    address: "Aix-en-Provence", capacity: 150, price: 180,
    area: 800, rating: 4.9, reviews: 56,
    description: "Mas du XVIIIe siècle avec piscine, oliveraie et vue sur la Sainte-Victoire. Le cadre parfait pour un mariage provençal.",
    amenities: ["Parking", "Cuisine", "Bar", "Sono"],
    active: true
  }
];

const MOCK_BOOKINGS_ANNONCEUR = [
  { id: 1, name: "Sophie M.", date: "2026-05-12", start: "18:00", duration: 4, guests: 45, status: "pending", message: "Anniversaire 30 ans" },
  { id: 2, name: "Thomas R.", date: "2026-05-18", start: "20:00", duration: 3, guests: 30, status: "confirmed", message: "Soirée d'équipe" },
  { id: 3, name: "Amina K.", date: "2026-06-01", start: "14:00", duration: 6, guests: 80, status: "pending", message: "Mariage civil" },
  { id: 4, name: "Paul D.", date: "2026-04-28", start: "10:00", duration: 5, guests: 20, status: "refused", message: "Shooting photo" }
];

const MOCK_RESERVATIONS_PARTICULIER = [
  { id: 1, spaceName: "Le Grand Loft", emoji: "🏙️", date: "2026-05-18", start: "20:00", duration: 3, guests: 30, status: "confirmed" },
  { id: 2, spaceName: "Jardin Secret", emoji: "🌿", date: "2026-06-15", start: "16:00", duration: 5, guests: 60, status: "pending" }
];
