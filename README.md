# OVA: Enfoques para el estudio de la Teoría General de Sistemas

## Autor
**Dylan Jaimes Ortega**  
Universidad Simón Bolívar  
Asignatura: Teoría General de Sistemas

---

## Descripción
Objeto Virtual de Aprendizaje (OVA) interactivo y responsive sobre los principales enfoques para el estudio de la Teoría General de Sistemas (TGS): reduccionista, sistémico, interdisciplinario, cibernético y de complejidad.

Desarrollado como proyecto final de la asignatura **Teoría General de Sistemas**, esta OVA ofrece una experiencia de aprendizaje completa con contenido teórico, comparadores interactivos, ejemplos prácticos, ejercicios con retroalimentación, tres juegos interactivos, videos curados y un quiz de evaluación final.

---

## Objetivo General
Comprender y comparar los principales enfoques para el estudio de la Teoría General de Sistemas, aplicándolos al análisis de situaciones reales en contextos organizacionales, ambientales y sociales.

## Objetivos Específicos
1. Identificar las características, ventajas y limitaciones de cada enfoque de la TGS.
2. Aplicar los enfoques al análisis de casos reales en empresas, ecosistemas y educación.
3. Distinguir entre pensamiento reduccionista y pensamiento sistémico en situaciones cotidianas.
4. Valorar la importancia de la interdisciplinariedad en la resolución de problemas complejos.
5. Utilizar herramientas cibernéticas y de complejidad para modelar sistemas adaptativos.

---

## Tecnologías Usadas
- **HTML5** — Estructura semántica de la página
- **CSS3** — Diseño responsive, animaciones, variables CSS, grid y flexbox
- **JavaScript (Vanilla ES6+)** — Interactividad: juegos, quiz, tabs, comparador
- Sin dependencias externas ni librerías de terceros

---

## Estructura del Proyecto
```
ova-enfoques-tgs-dylan-jaimes/
├── index.html          # Página principal de la OVA
├── styles.css          # Hoja de estilos completa
├── script.js           # Lógica interactiva (juegos, quiz, ejercicios)
├── README.md           # Este archivo
├── ficha-tecnica.md    # Ficha técnica del proyecto
└── assets/             # Carpeta para recursos adicionales (imágenes, etc.)
```

---

## Secciones de la OVA
| # | Sección | Contenido |
|---|---------|-----------|
| 1 | **Inicio** | Hero, autor, asignatura, botón de inicio |
| 2 | **Contextualización** | Qué es la TGS, importancia, diagrama de sistema |
| 3 | **Marco Conceptual** | 5 enfoques con tabs: definición, características, ventajas, limitaciones, ejemplo |
| 4 | **Comparador Interactivo** | Tabla comparativa dinámica por enfoque |
| 5 | **Ejemplos Prácticos** | 3 casos: empresa, ecosistema, universidad |
| 6 | **Ejercicios** | 3 ejercicios con retroalimentación inmediata |
| 7 | **Juegos Interactivos** | Juego 1: Relaciona, Juego 2: Clasifica, Juego 3: Construye el sistema |
| 8 | **Videos** | 3 videos embebidos de YouTube |
| 9 | **Quiz Final** | 10 preguntas con puntaje automático y retroalimentación |
| 10 | **Créditos** | Autoría, referencias bibliográficas en formato APA |

---

## Instrucciones para Ejecutar Localmente
1. Descarga o clona el repositorio.
2. Abre la carpeta del proyecto.
3. Haz doble clic en `index.html` para abrirlo en tu navegador.
4. También puedes usar la extensión **Live Server** de VS Code para un servidor local:
   - Instala Live Server en VS Code
   - Clic derecho sobre `index.html` → "Open with Live Server"

> No se requiere ninguna configuración adicional, servidor backend ni dependencias npm.

---

## Instrucciones para Publicar

### GitHub Pages
```bash
# 1. Crea un repositorio en GitHub
git init
git add .
git commit -m "OVA: Enfoques para el estudio de la TGS"
git remote add origin https://github.com/tu-usuario/ova-enfoques-tgs.git
git push -u origin main

# 2. En GitHub → Settings → Pages → Source: main branch / root
# 3. La OVA estará disponible en: https://tu-usuario.github.io/ova-enfoques-tgs/
```

### Vercel
```bash
# Opción 1: CLI
npm install -g vercel
vercel

# Opción 2: Arrastra la carpeta del proyecto a vercel.com/new
# Vercel detecta automáticamente que es un proyecto HTML estático
```

### Netlify
```bash
# Arrastra la carpeta completa del proyecto a app.netlify.com/drop
# O conecta tu repositorio de GitHub desde netlify.com
```

---

## Créditos y Referencias Bibliográficas

- Bertalanffy, L. von (1968). *General System Theory*. George Braziller.
- Chiavenato, I. (2006). *Introducción a la Teoría General de la Administración* (7.ª ed.). McGraw-Hill.
- Senge, P. M. (1990). *La quinta disciplina*. Doubleday.
- Wiener, N. (1948). *Cybernetics: Or Control and Communication in the Animal and the Machine*. MIT Press.
- Morin, E. (1990). *Introducción al pensamiento complejo*. ESF Éditeur / Gedisa.
- Checkland, P. (1981). *Systems Thinking, Systems Practice*. John Wiley & Sons.

---

*OVA desarrollada con fines académicos — Universidad Simón Bolívar — 2025*
