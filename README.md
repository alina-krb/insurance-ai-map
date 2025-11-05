# GenAI Insurance Vendor Map

An interactive map showcasing 64+ GenAI vendors in the insurance sector, built with Next.js, TypeScript, and Leaflet.js.

![GenAI Insurance Vendor Map](https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwind-css)

## Features

### 🗺️ Interactive Map
- **64 GenAI vendors** plotted on an interactive world map
- **Color-coded markers** by segment (CCaaS/ConvAI, VoiceAI, Marketing, etc.)
- **Click markers** to view detailed vendor information
- **Smooth pan & zoom** for easy navigation

### 🔍 Advanced Filtering
- **Search by name** - Find vendors instantly
- **Segment filter** - Filter by 12+ technology segments
- **Country filter** - Geographic filtering
- **Target tier** - Enterprise, Mid-market, SMB
- **Data residency** - EU, USA, Both
- **Multi-select** - Combine multiple filters
- **Real-time results** - Instant map updates

### 🏢 Company Information
- **Company logos** - Powered by Clearbit
- **Detailed popups** - Location, pricing, tier, data residency
- **Direct links** - Visit vendor websites
- **Professional design** - Clean, modern UI with shadcn/ui

## Tech Stack

- **Framework**: Next.js 16.0 (App Router)
- **Language**: TypeScript 5.9
- **Styling**: Tailwind CSS 3.4
- **UI Components**: shadcn/ui
- **Maps**: Leaflet.js + react-leaflet
- **Data**: PapaCSV parser
- **Logos**: Clearbit Logo API

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/insurance-ai-map.git
cd insurance-ai-map
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
insurance-ai-map/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page with map & filters
│   └── globals.css          # Global styles
├── components/
│   ├── filters/
│   │   └── filter-panel.tsx # Filter sidebar component
│   ├── map/
│   │   └── vendor-map.tsx   # Interactive map component
│   └── ui/                  # shadcn/ui components
├── lib/
│   ├── data/
│   │   └── vendors.ts       # CSV data loader
│   ├── types/
│   │   └── vendor.ts        # TypeScript types
│   ├── filters.ts           # Filter logic
│   ├── logo.ts              # Logo utilities
│   └── utils.ts             # Utilities
└── public/
    └── data/
        └── vendors.csv      # Vendor data
```

## Data Structure

The vendor data includes:
- Company name, website, logo
- Segment (CCaaS/ConvAI, VoiceAI, Marketing, CDP, etc.)
- HQ location (city, country, coordinates)
- Deployment type (SaaS, VPC, On-prem)
- Target tier (Enterprise, Mid-market, SMB)
- Data residency (EU, USA, Both)
- Pricing model
- Key integrations
- Performance scores

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/insurance-ai-map)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

### Deploy to Netlify

1. Push to GitHub
2. Connect repository in [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `.next`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC

## Acknowledgments

- Vendor data sourced from public information
- Logos provided by [Clearbit](https://clearbit.com/)
- Maps by [OpenStreetMap](https://www.openstreetmap.org/)

---

Built with ❤️ using Next.js and Leaflet.js
