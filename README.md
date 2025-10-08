# Dark Splash Portfolio

A modern, dark-themed portfolio website built with Next.js, featuring smooth animations, interactive elements, and a professional design.

## 🚀 Features

- **Responsive Design** - Fully responsive across all devices
- **Dark Theme** - Sleek dark mode design with purple/pink accents
- **Smooth Animations** - Powered by Framer Motion
- **Interactive Elements** - Custom cursor effects and hover animations
- **Project Showcase** - Stacking scroll effect for project cards
- **Contact Form** - Integrated with Web3Forms for email delivery
- **Resume Download** - One-click resume download functionality
- **Skills Section** - Animated logo carousel with tooltips

## 🛠️ Tech Stack

- **Framework:** Next.js 15.3.5 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **UI Components:** Shadcn/ui
- **Smooth Scrolling:** Lenis
- **Icons:** Lucide React, Simple Icons CDN
- **Forms:** Web3Forms API

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/amanverma-00/dark-splash-portfolio.git
cd dark-splash-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Contact.tsx        # Contact form section
│   ├── Hero.tsx           # Hero section with CTA
│   ├── Navigation.tsx     # Header navigation
│   ├── Projects.tsx       # Projects showcase
│   ├── Skills.tsx         # Skills section
│   └── ui/               # Shadcn/ui components
└── lib/                   # Utility functions
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section** - Edit `src/components/Hero.tsx`
2. **Projects** - Update projects array in `src/components/Projects.tsx`
3. **Skills** - Modify logo arrays in `src/components/Skills.tsx`
4. **Contact** - Update social links in `src/components/Contact.tsx`
5. **Resume** - Replace `public/Aman_Verma_Resume.pdf` with your resume

### Web3Forms Setup

1. Get a free API key from [Web3Forms](https://web3forms.com/)
2. Add it to `.env.local`
3. Update the access key in `src/components/Contact.tsx`

## 🚀 Deployment

### Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/amanverma-00/dark-splash-portfolio)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables
4. Deploy!

### Build for Production

```bash
npm run build
npm start
```

## 📄 License

MIT License - feel free to use this portfolio template for your own projects!

## 👨‍💻 Author

**Aman Verma**
- GitHub: [@amanverma-00](https://github.com/amanverma-00)
- LinkedIn: [Aman Verma](https://www.linkedin.com/in/aman-verma-563937294/)
- Email: vermaaman1072@gmail.com

---

⭐ Star this repo if you found it helpful!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
