# Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS for a software engineer.

## Features

- **Responsive Design**: Optimized for all devices (desktop, tablet, mobile)
- **Modern UI**: Clean and professional design with smooth animations
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Component-Based**: Modular and maintainable code structure
- **Interactive Elements**: Smooth scrolling, hover effects, and transitions

## Sections

- **Hero**: Eye-catching introduction with call-to-action
- **About**: Personal information and professional summary
- **Skills**: Technical skills with proficiency levels
- **Projects**: Featured projects with filtering capabilities
- **Experience**: Work history timeline
- **Contact**: Contact form and social links

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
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

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
portfolio-website/
├── public/
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── data/
│   └── portfolioData.ts
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Customization

### Personal Information

Edit the `data/portfolioData.ts` file to update:
- Personal details (name, title, contact info)
- Projects and their details
- Work experience
- Skills and proficiency levels

### Styling

The project uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Component styles in individual component files
- Global styles in `src/index.css`

## Technologies Used

- **React 18**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Vite**: Build tool and dev server
- **Lucide React**: Icons

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment

This project can be deployed to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

Simply run `npm run build` and deploy the contents of the `dist` folder.

## License

This project is open source and available under the [MIT License](LICENSE).
