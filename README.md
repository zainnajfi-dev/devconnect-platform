# DevConnect Platform

A modern platform connecting talented developers with exciting projects and opportunities. Built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Landing Page**: Animated hero section with search functionality
- **Role Selection**: Choose between Developer or Client paths
- **Authentication**: Complete login/signup flows with validation
- **Dashboard**: Responsive dashboard with sidebar navigation
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **TypeScript**: Full type safety throughout the application
- **Modern UI**: Clean, accessible interface with shadcn/ui components

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Theme**: next-themes for dark/light mode

## 📁 Project Structure

\`\`\`
devconnect-platform/
├── app/                          # Next.js App Router pages
│   ├── dashboard/               # Dashboard page
│   ├── forgot-password/         # Password reset page
│   ├── login/                   # Login pages (developer/user)
│   ├── select/                  # Role selection page
│   ├── signup/                  # Signup pages (developer/user)
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/                   # Reusable components
│   ├── auth/                    # Authentication components
│   ├── dashboard/               # Dashboard-specific components
│   ├── ui/                      # shadcn/ui components
│   ├── hero.tsx                 # Landing page hero
│   ├── navbar.tsx               # Navigation component
│   ├── role-selection.tsx       # Role selection cards
│   └── theme-provider.tsx       # Theme context provider
├── public/                      # Static assets
│   └── screenshots/             # App screenshots
├── .env.local                   # Environment variables
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
└── package.json                 # Dependencies and scripts
\`\`\`

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd devconnect-platform
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.local.example .env.local
   # Edit .env.local with your configuration
   \`\`\`

4. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

\`\`\`bash
npm run build
npm run start
\`\`\`

## 🎨 Design System

The application uses a consistent design system with:

- **Colors**: Blue primary, with semantic colors for success, warning, error states
- **Typography**: Inter font family with consistent sizing scale
- **Spacing**: Tailwind's spacing scale for consistent layouts
- **Components**: Reusable UI components built with Radix UI primitives
- **Animations**: Subtle hover effects and transitions for better UX

## 📱 Responsive Design

The application is built mobile-first with breakpoints:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

Key responsive features:
- Collapsible sidebar on mobile
- Stacked layouts on smaller screens
- Touch-friendly interactive elements
- Optimized typography scaling

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Screen reader compatibility
- High contrast color schemes
- Focus indicators

## 🔧 Configuration

### Theme Customization

Edit `tailwind.config.js` to customize:
- Color palette
- Typography scale
- Spacing system
- Border radius values

### Environment Variables

Key environment variables (see `.env.local`):
- Database connection strings
- Authentication provider keys
- Email service configuration
- File upload service keys

## 🚦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📸 Screenshots

Screenshots are available in the `/public/screenshots` directory:
- Landing page
- Role selection
- Authentication flows
- Dashboard views
- Mobile responsive layouts

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Lucide](https://lucide.dev/) for the icon library
- [Radix UI](https://www.radix-ui.com/) for accessible primitives

## 📞 Support

For support, email support@devconnect.com or join our Slack channel.

---

Built with ❤️ by the DevConnect team
