# Portfolio de Constanza Talin

Portfolio personal de Constanza Talin, desarrolladora y diseñadora web, orientado a
captar proyectos freelance. Construido con [Astro](https://astro.build) y desplegado
en Netlify en [constanzatalin.com](https://constanzatalin.com).

## Estructura

```text
/
├── public/
│   ├── favicon.ico
│   ├── img/            # Retrato
│   └── projects/       # Capturas de proyectos
├── src/
│   ├── components/     # Header, Hero, Projects, Services, Experience, About, Contact, Footer
│   ├── data/
│   │   └── projects.ts # Proyectos (orden, textos, enlaces e imágenes)
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── polpriv.astro
│   ├── scripts/
│   │   └── portfolio.ts # Filtros, modal, tema, formulario
│   └── styles/
│       └── portfolio.css
└── netlify/functions/
    └── contact.ts      # Envío del formulario de contacto (nodemailer)
```

Para añadir o reordenar proyectos, edita `src/data/projects.ts` y deja la captura
en `public/projects/`.

## Comandos

| Comando           | Acción                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Instala las dependencias                    |
| `npm run dev`     | Servidor local en `localhost:4321`          |
| `npm run build`   | Compila el sitio en `./dist/`              |
| `npm run preview` | Previsualiza la compilación en local        |

## Formulario de contacto

El formulario envía a `/.netlify/functions/contact`, que usa nodemailer con las
variables de entorno `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` y
`EMAIL` configuradas en Netlify. En local, la función solo responde si ejecutas
el proyecto con Netlify Dev (`npx netlify dev`).
