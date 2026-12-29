const NEKO_CONFIG = {
  whatsappNumber: "5492984318657", // Código de país + área + número, solo dígitos
  instagramHandle: "",
  deliveryZones: "Consultanos por tu barrio",
  deliveryDays: "Coordinamos el día de entrega por WhatsApp",
  heroPhoto: "./assets/tuco.webp",
  secondPhoto: "./assets/mesa-pollo.webp",
  video: "", // Opcional, por ejemplo "./assets/portada.mp4"
  productPhotos: {
    individuales: {Pollo: "", Carne: "", Pescado: ""},
    combos: {Pollo: "", Carne: "", Pescado: "", Mix: ""}
  },
  logo: "./assets/logo-neko.png",
  // Solo pautas aprobadas por la veterinaria. Se aplica la primera coincidencia.
  // Formato: { etapa: "Adulto", contextura: "Ideal", castrado: "Sí", desdeKg: ..., hastaKg: ..., gramos: ... }
  porciones: []
};
