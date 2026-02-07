# 🚀 Quick Start Guide

Get your portfolio up and running in 5 minutes!

## 📋 Prerequisites
- Node.js installed (v16+)
- Basic knowledge of React

## ⚡ Quick Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see your portfolio!

## 🎨 Essential Customizations

### Update Your Information (5 min)

#### 1. Hero Section (`src/components/Hero.jsx`)
```javascript
// Line 51 - Your name
<h1>JOHN DOE</h1>

// Line 4 - Your roles
const roles = ['Full Stack Developer', 'AI Engineer', ...];
```

#### 2. Contact Info (`src/components/Contact.jsx`)
```javascript
// Lines 30-45
const contactInfo = [
  { value: 'john.doe@example.com' },
  { value: '+91 98765 43210' },
  { value: 'Mumbai, India' }
];

// Lines 48-52 - Social links
const socialLinks = [
  { href: 'https://github.com/johndoe' },
  { href: 'https://linkedin.com/in/johndoe' },
  ...
];
```

#### 3. Projects (`src/components/Projects.jsx`)
Replace the example projects (lines 11-86) with your own:
```javascript
{
  title: 'My Awesome Project',
  description: 'Brief description',
  tech: ['React', 'Node.js'],
  github: 'https://github.com/you/project',
  live: 'https://project.com',
  ...
}
```

#### 4. Skills (`src/components/Skills.jsx`)
Update your tech stack (lines 9-32):
```javascript
skills: ['React.js', 'Python', 'Docker', ...]
```

#### 5. Footer (`src/components/Footer.jsx`)
```javascript
// Line 37 - Your name
<p>© 2024 John Doe. All rights reserved.</p>
```

## 🎨 Color Customization (Optional)

Edit `tailwind.config.js`:
```javascript
colors: {
  'cyber-black': '#0a0a0f',    // Main background
  'cyber-purple': '#8b5cf6',   // Primary accent
  'cyber-pink': '#d946ef',     // Secondary accent
}
```

## 📧 Enable Contact Form

### Option 1: EmailJS (Easiest)

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Create a service and template
3. Install EmailJS:
```bash
npm install @emailjs/browser
```
4. Update `src/components/Contact.jsx`:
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

## 🚀 Deploy in 2 Minutes

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
1. Build: `npm run build`
2. Drag `dist` folder to [app.netlify.com](https://app.netlify.com/)

## 🎯 Next Steps

1. ✅ Add your actual projects
2. ✅ Update About section with your story
3. ✅ Add real GitHub/LinkedIn links
4. ✅ Set up contact form
5. ✅ Deploy to production
6. ✅ Share with the world! 🌍

## 🆘 Common Issues

### Port 3000 already in use?
```bash
# Use different port
npm run dev -- --port 3001
```

### Build fails?
```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run build
```

### Animations not working?
Make sure Framer Motion is installed:
```bash
npm install framer-motion
```

## 📞 Need Help?

- Check the [Full README](README.md)
- Open an issue on GitHub
- Review component comments

---

**Ready to impress recruiters? Let's go! 🚀**
