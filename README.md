# Portafolio Profesional — Desarrollador Java Full Stack Jr.

Portafolio web construido con HTML semántico, CSS personalizado y JavaScript vanilla.

---

## ✨ Características principales

Este proyecto incluye:

### 1. Identidad y navegación
- ✅ Nombre y perfil profesional visibles
- ✅ Presentación clara de habilidades y objetivos
- ✅ Navegación funcional con enlaces internos y suaves
- ✅ Espacio para descargar CV
- ✅ Enlaces a redes profesionales (GitHub, LinkedIn)

### 2. Diseño y experiencia de usuario
- ✅ Paleta de colores profesional y sobria: **azul principal · negro · blanco · rojo (acento)**
- ✅ Contraste suficiente en todos los elementos
- ✅ Jerarquía visual clara: títulos, textos, botones
- ✅ Tipografía legible y espaciado consistente
- ✅ Estados de foco visibles para navegación por teclado

### 3. Proyectos y habilidades
- ✅ Dos proyectos destacados con toda la información
- ✅ Descripción del problema, solución y participación
- ✅ Tecnologías usadas claramente mencionadas
- ✅ Espacio para screenshots, enlaces a repositorio y demo

### 4. Responsive y accesibilidad
- ✅ Diseño responsive: móvil, tablet y escritorio
- ✅ Sin scroll horizontal involuntario
- ✅ Menú hamburguesa para móvil
- ✅ Navegación por teclado (Tab) funcional
- ✅ Imágenes con texto alternativo preparado
- ✅ HTML semántico (`<header>`, `<main>`, `<section>`, `<article>`, `<nav>`)

### 5. Calidad técnica
- ✅ HTML semántico y nombres de clases descriptivos (BEM-inspired)
- ✅ Sin errores de consola
- ✅ Espacio para imágenes optimizadas
- ✅ Meta tags (título, descripción, favicon)

---

## 📂 Estructura del proyecto

```
PortafolioV2/
│
├── index.html                # Archivo principal
│
├── assets/
│   ├── css/
│   │   └── style.css         
│   ├── js/
│   │   └── main.js           
│   └── img/                 
│       ├── favicon.ico      
│       ├── tu-foto.jpg      
│       ├── proyecto1.png     
│       └── cv.pdf 
│
└── README.md 
```

---

## 🎨 Paleta de colores

**Colores principales:**

| Color             | Hex       | Uso                              |
|-------------------|-----------|----------------------------------|
| Azul oscuro       | `#0a1628` | Fondo principal                  |
| Azul medio        | `#1e4d8c` | Fondo secundario, acentos        |
| Azul claro        | `#3b82d6` | Botones primarios, enlaces       |
| Negro             | `#0d0d0d` | Texto en elementos claros        |
| Blanco            | `#ffffff` | Texto principal                  |
| Rojo              | `#dc2626` | Acento secundario (habilidades)  |

---

## 🔧 Funcionalidades incluidas

### JavaScript
- **Menú móvil** con apertura/cierre animada
- **Active link** en navegación según scroll
- **Animación de entrada** al hacer scroll (Intersection Observer)
- **Validación básica** de formulario de contacto

### Accesibilidad
- Uso de etiquetas semánticas
- Atributos `aria-label`, `aria-labelledby`, `aria-expanded`
- Estados `:focus-visible` resaltados
- Navegación por teclado completamente funcional

### Responsive
- Breakpoints en 900px (tablet) y 640px (móvil)
- Menú hamburguesa automático en móvil
- Grid y flexbox para adaptabilidad

---

## ✍️ Créditos

Desarrollado con:
- **HTML5 semántico**
- **CSS3** (custom properties, Grid, Flexbox)
- **JavaScript ES6** (Intersection Observer, event handling)