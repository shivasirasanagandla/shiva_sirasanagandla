# Shiva Sirasanagandla - Advanced AI Portfolio

A modern, interactive portfolio website built with Next.js, TypeScript, and Tailwind CSS, featuring advanced animations, morphological effects, and professional design.

## ✨ Features

- **Book Opening Animation**: Stunning initial loading effect with book opening animation
- **Morphological Effects**: Dynamic blob shapes with smooth animations
- **Monographic Color Scheme**: Professional blue-based color palette
- **Smooth Transitions**: Framer Motion animations throughout
- **Interactive Sections**: Engaging user experience with hover effects
- **Responsive Design**: Mobile-first approach with perfect responsiveness
- **Contact Integration**: Working contact form with email functionality
- **Social Links**: GitHub, LinkedIn, and email integration
- **Project Showcase**: Detailed project cards with live demo and source links

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom animations
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React for consistent iconography
- **3D Effects**: Three.js integration ready
- **Email**: EmailJS for contact form functionality

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to `http://localhost:3000`

## 🎨 Customization

### Personal Information
Update your details in the following components:
- `components/Hero.tsx` - Name, roles, and introduction
- `components/About.tsx` - Personal story and philosophy
- `components/Experience.tsx` - Work experience and education
- `components/Projects.tsx` - Your projects and achievements
- `components/Contact.tsx` - Contact information and social links

### Profile Image
Replace `shive.jpg` with your professional photo in the public directory.

### Colors and Styling
Modify the color scheme in `tailwind.config.js`:
- Primary colors for accent elements
- Dark theme variations
- Custom animations and effects

## 📱 Sections

1. **Loading Screen**: Professional loading animation
2. **Book Opening**: Unique book opening effect
3. **Hero Section**: Dynamic typing animation with your roles
4. **About**: Personal story with interactive stats
5. **Skills**: Animated skill bars and technology showcase
6. **Experience**: Timeline-based work history
7. **Projects**: Interactive project cards with filtering
8. **Contact**: Working contact form with social links

## 🌟 Key Features

### Advanced Animations
- Book opening effect on initial load
- Morphological blob animations
- Smooth scroll-triggered animations
- Hover effects and micro-interactions

### Professional Design
- Glassmorphism effects
- Gradient text and backgrounds
- Clean typography with Inter font
- Consistent spacing and layout

### User Experience
- Smooth navigation with active section highlighting
- Mobile-responsive hamburger menu
- Loading states and form validation
- Accessibility considerations

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify

### Manual Deployment
1. Build: `npm run build`
2. Export: `npm run export` (if using static export)
3. Deploy the generated files

## 📧 Contact Form Setup

To enable the contact form:

1. **EmailJS Setup**
   - Create account at [EmailJS](https://www.emailjs.com/)
   - Create email service and template
   - Update service ID and template ID in `Contact.tsx`

2. **Environment Variables**
   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

## 🔧 Performance Optimizations

- Next.js Image optimization
- Lazy loading for animations
- Code splitting and tree shaking
- Optimized bundle size
- SEO-friendly meta tags

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio. If you make improvements, pull requests are welcome!

## 📞 Support

If you need help customizing this portfolio, feel free to reach out:
- Email: shiva.sirasanagandla@gmail.com
- LinkedIn: [Shiva Sirasanagandla](https://linkedin.com/in/shivasirasanagandla)
- GitHub: [shivasirasanagandla](https://github.com/shivasirasanagandla)

---

Built with ❤️ by Shiva Sirasanagandla
