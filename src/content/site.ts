/**
 * Datos del sitio en un solo lugar. Si un valor está vacío, el componente que lo usa no se muestra.
 * No inventar datos: ver PENDIENTES.md.
 */
export const site = {
  nombre: "Punto de Quiebre",
  frase: "El crecimiento duele, pero el estancamiento mata.",
  promesa: "Multiplica tus ingresos, recupera tu tiempo.",
  // Dominio definitivo (canónico, con www)
  url: "https://www.puntodequiebre.pro",
  /** Nombre público del CRM. */
  crmNombre: "Multichat",
  // [pendiente] URL de la app (entrar a la app)
  appUrl: "",
  // Login de la app del CRM (desde ahí se compra el plan con Stripe)
  crmLogin: "https://crm.puntodequiebre.pro/login",
  // Solicitud de alta de una empresa nueva (se aprueba y arranca la prueba de 30 días)
  crmRegistro: "https://crm.puntodequiebre.pro/registro",
  contacto: {
    correo: "marketing@disenartemx.com",
    whatsapp: "524271004183", // 427 100 41 83 (solo dígitos, con 52)
    ciudad: "", // [pendiente]
    horario: "", // [pendiente]
  },
  redes: {
    instagram: "", // [pendiente]
    tiktok: "",
    facebook: "",
    linkedin: "",
    youtube: "",
  },
  razonSocial: "", // [pendiente] razón social cuando esté constituida
  /** Responsable de los datos personales (aviso de privacidad). */
  responsable: "Diseñarte México",
  domicilio: "", // [pendiente] obligatorio en el aviso de privacidad; si está vacío no se muestra
  actualizacionLegal: "9 de diciembre de 2026",
  /** Páginas que ya se publican. Casos de éxito y Creadores existen pero están fuera del menú y del sitemap. */
  menu: [
    { href: "/programas", texto: "Programas" },
    { href: "/nosotros", texto: "Nosotros" },
  ],
} as const;
