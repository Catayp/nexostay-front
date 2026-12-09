import { managedHotels } from "../../common/data/mockData";

export const ownerHotels = managedHotels.map(
  ([name, location, rooms, rating, status], index) => ({
    id: String(index + 1),
    name,
    location,
    rooms,
    rating,
    status,
    description:
      "Alojamiento con espacios cómodos y servicios diseñados para ofrecer una estadía agradable.",
    phone: "+52 998 890 3800",
    email: "manage@stayhub.com",
    website: "https://grandmarina.com",
  }),
);

export const ownerRooms = [
  {
    id: "1",
    name: "Deluxe Ocean View",
    hotel: "Grand Marina Resort",
    capacity: "2 adultos",
    price: "$189",
    status: "Disponible",
    type: "Suite Ejecutiva",
    bed: "King Size",
    description:
      "Habitación con terraza privada y vista panorámica al mar, equipada para una estadía cómoda.",
    amenities: ["Aire acondicionado", "Wi-Fi Premium", "TV LCD 55 pulgadas"],
  },
  {
    id: "2",
    name: "Suite Imperial",
    hotel: "Grand Marina Resort",
    capacity: "4 adultos",
    price: "$320",
    status: "Disponible",
    type: "Suite Ejecutiva",
    bed: "2 King Size",
    description:
      "Suite amplia con sala de estar, balcón y vistas panorámicas al océano.",
    amenities: ["Aire acondicionado", "Wi-Fi Premium", "Caja de seguridad"],
  },
  {
    id: "3",
    name: "Habitación Estándar",
    hotel: "Alpine Vista Lodge",
    capacity: "2 adultos",
    price: "$140",
    status: "Pendiente",
    type: "Habitación Estándar",
    bed: "Queen Size",
    description:
      "Habitación acogedora con las comodidades esenciales para descansar.",
    amenities: ["Wi-Fi", "TV LCD", "Baño privado"],
  },
];

export const ownerServices = [
  {
    id: "1",
    name: "Desayuno buffet",
    description: "Desayuno para dos",
    price: "$25",
    availability: "Todos los días",
    status: "Activo",
    category: "Gastronomía",
    duration: "90 minutos",
    capacity: "2 personas",
    includes: ["Bebida de cortesía", "Selección de alimentos"],
  },
  {
    id: "2",
    name: "Traslado aeropuerto",
    description: "Transporte privado",
    price: "$45",
    availability: "Bajo solicitud",
    status: "Activo",
    category: "Transporte",
    duration: "2 horas",
    capacity: "4 personas",
    includes: ["Transporte de ida y vuelta", "Equipamiento necesario"],
  },
  {
    id: "3",
    name: "Spa premium",
    description: "Masaje de 60 minutos",
    price: "$80",
    availability: "Todos los días",
    status: "Activo",
    category: "Spa / Wellness",
    duration: "60 minutos",
    capacity: "2 personas",
    includes: ["Bebida de cortesía", "Equipamiento necesario"],
  },
];
