# Shaheer Ahmed Siddiqui - 3D Portfolio Website

A stunning, immersive 3D portfolio website built with React, Three.js, GSAP, and Framer Motion. This portfolio showcases the skills and projects of Shaheer Ahmed Siddiqui, a Full Stack Software Developer.

![Portfolio Preview](./preview.png)

## 🌟 Features

- **Immersive 3D Background** - Interactive starfield, floating geometric shapes, and network connections using Three.js
- **Smooth Animations** - Powered by GSAP and Framer Motion for fluid user experience
- **Custom Cursor** - Interactive cursor that follows user movement
- **Scroll Progress Indicator** - Visual progress bar at the top
- **Glassmorphism Design** - Modern UI with blur effects and gradients
- **Responsive Design** - Fully optimized for all screen sizes
- **Performance Optimized** - Efficient 3D rendering with proper cleanup

## 🚀 Tech Stack

- **React 18** - UI framework
- **Three.js** - 3D graphics and animations
- **React Three Fiber** - React renderer for Three.js
- **Drei** - Useful helpers for React Three Fiber
- **GSAP** - Professional animation library
- **Framer Motion** - React animation library
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Project Structure

```
portfolio-website/
├── src/
│   ├── components/
│   │   ├── About.jsx          # About section with 3D torus knot
│   │   ├── Contact.jsx        # Contact form and info
│   │   ├── CustomCursor.jsx   # Custom cursor component
│   │   ├── Education.jsx      # Education timeline
│   │   ├── Footer.jsx         # Site footer
│   │   ├── Hero.jsx           # Hero section with 3D sphere
│   │   ├── Navbar.jsx         # Navigation bar
│   │   ├── Projects.jsx       # Projects gallery
│   │   ├── Skills.jsx         # Skills visualization
│   │   └── ThreeBackground.jsx # Global 3D background
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html                 # HTML template
├── package.json               # Project dependencies
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
└── postcss.config.js         # PostCSS configuration
```

## 🎨 Design System

### Colors
- **Primary**: `#00f3ff` (Cyber Cyan)
- **Secondary**: `#7000ff` (Electric Purple)
- **Background**: `#050505` (Almost Black)
- **Surface**: `#0a0a1a` (Deep Navy)

### Typography
- **Headings**: Space Grotesk
- **Body**: Inter

### Effects
- Glassmorphism with backdrop blur
- Neon glow effects
- Gradient text overlays
- Smooth hover transitions

## 📱 Sections

1. **Hero** - Introduction with animated 3D sphere
2. **About** - Personal background and strengths
3. **Skills** - Technical skills with progress bars and 3D visualization
4. **Education** - Academic timeline
5. **Projects** - Featured projects gallery
6. **Contact** - Contact form and social links

## 🔧 Customization

### Changing Colors
Edit `tailwind.config.js` to modify the color palette:

```javascript
colors: {
  primary: '#00f3ff',
  secondary: '#7000ff',
  background: '#050505',
  surface: '#0a0a1a',
}
```

### Updating Profile Information
Edit the respective components to update:
- `Hero.jsx` - Name, title, tagline
- `About.jsx` - Bio and strengths
- `Skills.jsx` - Technical skills
- `Education.jsx` - Education history
- `Contact.jsx` - Contact information

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🤝 Connect

- **GitHub**: [@Shahirsiddiqui](https://github.com/Shahirsiddiqui)
- **LinkedIn**: [shaheer-ahmed-siddiqui](https://linkedin.com/in/shahirsiddiqui)
- **Email**: siddiquishahir936@gmail.com

## 🙏 Acknowledgments

- [Three.js](https://threejs.org/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/)
- [GSAP](https://greensock.com/gsap/)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
