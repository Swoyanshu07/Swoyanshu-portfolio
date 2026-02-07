# 🚀 Cyberpunk Developer Portfolio

A modern, highly animated personal developer portfolio website with a futuristic cyberpunk aesthetic. Built with React, Vite, Tailwind CSS, and Framer Motion.

![Portfolio Preview](https://via.placeholder.com/1200x630?text=Cyberpunk+Developer+Portfolio)

## ✨ Features

### 🎨 Design & Animations
- **Dark Cyberpunk Theme** - Black background with purple/pink neon gradients
- **Glassmorphism Effects** - Modern glass-like UI components
- **Smooth Animations** - Powered by Framer Motion
- **Custom Cursor** - Interactive cursor with glow effect (desktop)
- **Scroll Progress Bar** - Visual feedback for page scroll
- **Hover Effects** - Magnetic buttons and glow effects
- **Floating Background Blobs** - Animated gradient orbs
- **Grid Pattern Background** - Subtle cyberpunk grid overlay

### 📱 Sections
1. **Hero Section**
   - Large animated heading
   - Typing animation for roles
   - Call-to-action buttons
   - Floating decorative elements

2. **About Me**
   - Personal introduction
   - Highlight cards
   - Statistics showcase

3. **Skills Section**
   - Categorized tech stack
   - Animated skill badges
   - Gradient category headers
   - "Currently Exploring" section

4. **Projects** (★ Featured)
   - Glassmorphism project cards
   - Interactive modal on click
   - Tech stack badges
   - GitHub & Live demo links
   - 4 Showcase projects:
     - Spotify Clone
     - AI Crop Disease Detection
     - Face Detection System
     - E-Commerce Store

5. **Education**
   - B.Tech Computer Science details
   - Key learnings highlight
   - University information

6. **Contact**
   - Contact information cards
   - Working contact form
   - Social media links
   - Email integration ready

7. **Footer**
   - Branding
   - Copyright information

### 🎯 Additional Features
- **Fully Responsive** - Mobile, Tablet, Desktop optimized
- **Smooth Scrolling** - Seamless navigation
- **Floating Social Icons** - Quick access to profiles
- **Section Reveal Animations** - Elements animate on scroll into view
- **Production Ready** - Clean, optimized code

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI Library
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library

### Fonts
- **Orbitron** - Display font (headings)
- **Space Mono** - Monospace font (body)
- **Rajdhani** - Accent font (labels, buttons)

### Icons
- **Lucide React** - Modern icon library

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Step 1: Clone the Repository
```bash
git clone <your-repo-url>
cd developer-portfolio
```

### Step 2: Install Dependencies
```bash
npm install
# or
yarn install
```

### Step 3: Start Development Server
```bash
npm run dev
# or
yarn dev
```

The site will be available at `http://localhost:3000`

### Step 4: Build for Production
```bash
npm run build
# or
yarn build
```

The optimized build will be in the `dist` folder.

### Step 5: Preview Production Build
```bash
npm run preview
# or
yarn preview
```

## 🎨 Customization Guide

### 1. Personal Information

**Update Hero Section** (`src/components/Hero.jsx`):
```javascript
// Line 51 - Change your name
<h1>YOUR NAME</h1>

// Line 4-7 - Change roles in typing animation
const roles = ['MERN Stack Developer', 'AI Enthusiast', ...];

// Line 58-62 - Update introduction text
<p>Your introduction here...</p>
```

**Update About Section** (`src/components/About.jsx`):
- Update text content in lines 66-92
- Modify statistics in lines 103-108

**Update Education** (`src/components/Education.jsx`):
- Change degree, university, year info
- Update key learnings list

**Update Contact Info** (`src/components/Contact.jsx`):
```javascript
// Lines 30-45 - Update email, phone, location
const contactInfo = [
  { value: 'your.email@example.com', ... },
  { value: '+91 XXXXX XXXXX', ... },
  { value: 'Your City, State', ... }
];

// Lines 48-52 - Update social media links
const socialLinks = [
  { href: 'https://github.com/yourusername', ... },
  { href: 'https://linkedin.com/in/yourusername', ... },
  ...
];
```

### 2. Projects

Edit `src/components/Projects.jsx` (lines 11-86):

```javascript
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Short description',
    longDescription: 'Detailed description...',
    tech: ['React', 'Node.js', ...],
    features: ['Feature 1', 'Feature 2', ...],
    github: 'https://github.com/yourusername/project',
    live: 'https://yourproject.com',
    gradient: 'from-green-500 to-emerald-600',
    icon: '🎵'
  },
  // Add more projects...
];
```

### 3. Skills

Edit `src/components/Skills.jsx` (lines 9-32):

```javascript
const skillCategories = [
  {
    title: 'Frontend',
    color: 'from-cyber-purple to-purple-600',
    skills: ['React.js', 'HTML5', ...] // Add your skills
  },
  // Add more categories...
];
```

### 4. Colors & Theme

Edit `tailwind.config.js` to change color scheme:

```javascript
colors: {
  'cyber-black': '#0a0a0f',
  'cyber-purple': '#8b5cf6',
  'cyber-pink': '#d946ef',
  // Add your custom colors
}
```

### 5. Fonts

To change fonts, update:
1. `index.html` - Google Fonts link
2. `tailwind.config.js` - Font family definitions
3. Component classes - Replace font-display, font-body, font-accent

### 6. Contact Form Integration

To make the contact form functional:

**Option A: EmailJS (Recommended for beginners)**
1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Install: `npm install @emailjs/browser`
3. Update `Contact.jsx` handleSubmit function:

```javascript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  
  try {
    await emailjs.send(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      formData,
      'YOUR_PUBLIC_KEY'
    );
    setSubmitStatus('success');
  } catch (error) {
    setSubmitStatus('error');
  }
  setIsSubmitting(false);
};
```

**Option B: Custom Backend API**
Create your own backend endpoint and replace the setTimeout simulation with:
```javascript
const response = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});
```

## 📁 Project Structure

```
developer-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── FloatingSocials.jsx
│   │   └── CustomCursor.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── package.json
└── README.md
```

## 🚀 Deployment

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify
1. Build: `npm run build`
2. Drag & drop `dist` folder to [Netlify](https://app.netlify.com/)

### Deploy to GitHub Pages
1. Install: `npm install --save-dev gh-pages`
2. Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Run: `npm run deploy`

## 🎯 Performance Optimization

- ✅ Code splitting with React lazy loading
- ✅ Image optimization
- ✅ Minified CSS and JS
- ✅ Tree shaking
- ✅ Gzip compression
- ✅ Lazy loading animations

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📄 License

This project is [MIT](LICENSE) licensed.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourusername)

## 🙏 Acknowledgments

- Design inspiration: Cyberpunk aesthetics
- Icons: Lucide React
- Fonts: Google Fonts
- Animation: Framer Motion

---

⭐ If you found this helpful, please give it a star!

Made with ❤️ and ☕
