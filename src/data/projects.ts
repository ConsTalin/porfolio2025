export interface Project {
  title: string;
  /** "codigo" = Desarrollo Web, "wordpress" = Diseño Web (Yuxta es ambos) */
  kind: string;
  label: string;
  featured?: boolean;
  archive?: boolean;
  img: string;
  alt: string;
  desc: string;
  stack: string[];
  url: string;
}

export const projects: Project[] = [
  {
    title: "Yuxta",
    kind: "codigo wordpress",
    label: "Cliente · WordPress a medida",
    featured: true,
    img: "/projects/yuxta.webp",
    alt: "Web de Yuxta, estudio de arquitectura e interiorismo: «Del conjunto al detalle»",
    desc: "Mi web más reciente: un estudio de arquitectura e interiorismo de Santa Fe, Argentina, con el lema «Del conjunto al detalle». Tema de WordPress hecho a medida —sin tema comercial ni maquetador visual— y panel gestionable para que el cliente suba y actualice sus proyectos con autonomía.",
    stack: ["WordPress", "Tema a medida", "PHP", "HTML", "CSS", "JavaScript"],
    url: "https://yuxta.com.ar/",
  },
  {
    title: "Congreso Ziacom",
    kind: "wordpress",
    label: "Cliente · WordPress",
    img: "/projects/congresoZiacom.webp",
    alt: "Web del II Congreso Internacional de Ziacom",
    desc: "Diseño y desarrollo del sitio del congreso de Ziacom: WordPress con WPBakery y personalizaciones en HTML, CSS y JavaScript. Diseño responsive y optimización SEO para un evento internacional.",
    stack: ["WordPress", "WPBakery", "HTML", "CSS", "JavaScript"],
    url: "https://congreso.ziacom.com/",
  },
  {
    title: "Estudio 208",
    kind: "wordpress",
    label: "Cliente · WordPress",
    img: "/projects/estudio208.webp",
    alt: "Web de Estudio 208, estudio de cocinas y reformas",
    desc: "Sitio para un estudio de diseño de cocinas, baños y reformas integrales. Diseñado y desarrollado en WordPress con WPBakery y ajustes en HTML, CSS y JavaScript.",
    stack: ["WordPress", "WPBakery", "HTML", "CSS", "JavaScript"],
    url: "https://fejuestudio.com/",
  },
  {
    title: "Web ACOAD",
    kind: "codigo",
    label: "Voluntariado · Código",
    img: "/projects/acoad.webp",
    alt: "Web de ACOAD servicios asistenciales",
    desc: "Web estática desarrollada de forma voluntaria para ACOAD con Astro y Tailwind CSS: maquetación responsive, estructura de contenido clara y una web ligera, moderna y accesible.",
    stack: ["Astro", "Tailwind CSS", "HTML", "CSS", "JavaScript"],
    url: "https://acoad.org/",
  },
  {
    title: "Ilcapo",
    kind: "wordpress",
    label: "Cliente · WordPress",
    img: "/projects/ilcapo.webp",
    alt: "Web de Ilcapo, cadena de restaurantes",
    desc: "Sitio para una cadena de restaurantes en WordPress con Elementor, traducciones con WPML y gestión por FTP. Diseño responsive e interfaz amable para el usuario.",
    stack: ["WordPress", "Elementor", "WPML", "CSS"],
    url: "https://www.ilcapo.net/",
  },
  {
    title: "Appointment Manager App",
    kind: "codigo",
    label: "Personal · En progreso",
    archive: true,
    img: "/projects/appointmentApp.png",
    alt: "Aplicación de gestión de citas en desarrollo",
    desc: "Aplicación de citas web centrada en la interacción entre usuarios: registro, perfiles, sistema de matching y diseño responsive. Proyecto personal para aplicar arquitectura web, manejo de estados y desarrollo full stack.",
    stack: ["React", "TypeScript", "Node.js", "HTML", "CSS", "JavaScript"],
    url: "https://github.com/ConsTalin/appointment-app/tree/dev",
  },
  {
    title: "Simulador de Seguimiento en Twitter",
    kind: "codigo",
    label: "Personal · React",
    archive: true,
    img: "/projects/twitter.webp",
    alt: "Simulador de seguimiento estilo Twitter en React",
    desc: "App interactiva en React que emula el seguimiento de Twitter: seguir y dejar de seguir actualiza el estado en tiempo real. Manejo de estados, eventos y renderizado condicional.",
    stack: ["React", "Node.js", "HTML", "CSS", "JavaScript"],
    url: "https://github.com/ConsTalin/00-hola-mundo.git",
  },
  {
    title: "Primera Web",
    kind: "codigo",
    label: "Personal · El origen",
    archive: true,
    img: "/projects/primeraWeb.webp",
    alt: "Primera web de Constanza, con una zapatilla rosa",
    desc: "Mi primer proyecto web, con HTML, CSS y JavaScript básico. Diseño sencillo y mucho aprendizaje: el inicio del camino y la prueba de que practicar funciona.",
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://github.com/ConsTalin/P-ginaWeb",
  },
];

export const clientProjects = projects.filter((p) => !p.archive);
export const archiveProjects = projects.filter((p) => p.archive);
