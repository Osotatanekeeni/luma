# Luma - Dating App Landing Page

A modern, responsive landing page for Luma, a dating application that focuses on meaningful connections, intentional dating, and authentic relationships.

## 🌟 Features

- **Hero Section** - Eye-catching introduction with active user statistics
- **About Section** - Mission statement and compatibility rate showcase
- **How It Works** - Step-by-step guide with visual representations
- **Features Section** - Highlights trust, privacy, and respectful interactions
- **Testimonials** - Auto-rotating user testimonials with smooth transitions
- **Footer** - Contact information and social links
- **Fully Responsive** - Optimized for mobile, tablet, and desktop devices

## 🚀 Tech Stack

- **Framework:** [Next.js 16.1.1](https://nextjs.org/) (React 19)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Fonts:** 
  - Inter (18pt, 24pt, 28pt variants)
  - Manrope (Variable weight)

## 📁 Project Structure

```
luma/
├── app/
│   ├── components/
│   │   └── Navbar.tsx          # Navigation bar component
│   ├── sections/
│   │   ├── Hero.tsx            # Hero section with CTA
│   │   ├── About.tsx           # About Luma section
│   │   ├── HowItWorks.tsx      # Process explanation
│   │   ├── Features.tsx        # Key features showcase
│   │   ├── Testimonials.tsx    # User testimonials carousel
│   │   └── Footer.tsx          # Footer section
│   ├── layout.tsx              # Root layout with font configuration
│   ├── page.tsx                # Main page composition
│   └── globals.css             # Global styles
├── public/
│   ├── fonts/                  # Custom font files
│   └── images/                 # Image assets
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
```

## 🎨 Design Features

### Color Palette
- **Primary Red:** `#B74646`
- **Light Red Background:** `#FFF1EDE6`, `#FFF8F4`
- **Text Dark:** `#333333`
- **Text Muted:** `#6F6A67`
- **Accent:** `#FF6B6B`

### Typography
- **Display Font:** Inter (for body text and headings)
- **UI Font:** Manrope (for interface elements)

### Responsive Breakpoints
- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 768px (md)
- **Desktop:** > 768px (lg, xl)

## 🛠️ Getting Started

### Prerequisites
- Node.js 20.x or higher
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd luma
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🖼️ Assets Required

Place the following images in the `public/images/` directory:

### Required Images:
- `Logo.png` - Company logo
- `HeroImage.png` - Hero section main image
- `User1.png` to `User5.png` - Active user avatars
- `AboutImage.png` - About section image
- `CreateProfile.png` - How it works step 1
- `DiscoverMatches.png` - How it works step 2
- `StartConversations.png` - How it works step 3
- `TestimonialUser1.png` to `TestimonialUser3.png` - Testimonial user photos
- `OpenQuote.png` - Opening quotation mark
- `CloseQuote.png` - Closing quotation mark

## 🎯 Key Components

### Testimonials Auto-Rotation
The testimonials section features an auto-rotating carousel that cycles through user testimonials every second. This is implemented using React hooks (`useState` and `useEffect`) with automatic cleanup.

### Responsive Design
All sections are fully responsive with:
- Mobile-first approach
- Hidden elements on small screens (hero image, navigation links)
- Flexible layouts that stack on mobile
- Optimized text sizes and spacing

## 🔧 Customization

### Updating Colors
Edit the color values in component files or create a centralized color system in `globals.css`.

### Modifying Testimonials
Update the testimonials array in `app/sections/Testimonials.tsx`:
```tsx
const testimonials = [
  {
    name: "Name, Age",
    role: "Profession",
    feedback: "Testimonial text...",
    image: "/images/TestimonialUserX.png"
  }
]
```

### Adjusting Rotation Speed
In `Testimonials.tsx`, modify the interval value (currently 1000ms = 1 second):
```tsx
setInterval(() => {
  // rotation logic
}, 1000) // Change this value
```

## 📱 Mobile Responsiveness

Each section is optimized for mobile devices:
- **Navbar:** Hides navigation links, shows only logo and CTA buttons
- **Hero:** Stacks content vertically, hides hero image
- **About:** Single column layout with adjusted text sizes
- **Features:** Cards stack vertically
- **How It Works:** Steps displayed in a single column
- **Testimonials:** Image appears above text, reduced sizes

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy to Vercel
```

### Other Platforms
Build the application and deploy the `.next` folder:
```bash
npm run build
npm run start
```

## 📄 License

This project is private and proprietary.

## 👥 Contributing

This is a private project. Contact the repository owner for contribution guidelines.

## 📞 Support

For issues or questions, please contact the development team.

---
