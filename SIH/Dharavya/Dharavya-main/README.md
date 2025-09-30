# Dharavya - Indian Heritage in Augmented Reality

A Next.js web application that brings Indian cultural heritage to life through AI-powered features, 3D models, and interactive experiences.

## 🌟 Features

- **Monument Explorer**: Browse and explore detailed information about Indian monuments
- **AI Cultural Chatbot**: Ask questions about monuments and get intelligent responses
- **Translation System**: Translate the entire website into 40+ languages including all major Indian languages
- **Review System**: Community-driven reviews and ratings for monuments
- **Trip Planner**: AI-powered itinerary generation for visiting multiple monuments
- **3D Viewer**: Interactive 3D models of monuments with AR support
- **Monument Placement Game**: Educational game to learn monument locations
- **AR Interaction Guidance**: AI-powered guidance for AR experiences

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17.0 or higher
- npm or yarn
- Google Gemini API Key ([Get one here](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Dharavya-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your Google Gemini API key:
   ```env
   GOOGLE_GENAI_API_KEY=your_api_key_here
   GOOGLE_API_KEY=your_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GOOGLE_GENAI_API_KEY` | Google Gemini API key for AI features | Yes |
| `GOOGLE_API_KEY` | Alternative Google API key | Yes |
| `NODE_ENV` | Environment (development/production) | No |

### API Key Setup

You can set the API key in two ways:

1. **Environment Variables** (Recommended for production)
   - Set in `.env.local` file
   - Set in your hosting platform's environment variables

2. **In-App Configuration** (For testing)
   - Click the chatbot button in the bottom right
   - Click "Set Gemini API Key"
   - Paste your API key

## 📦 Project Structure

```
Dharavya-main/
├── src/
│   ├── ai/                      # AI flows and configurations
│   │   ├── flows/               # AI feature implementations
│   │   │   ├── translate.ts     # Translation AI flow
│   │   │   ├── cultural-chatbot.ts
│   │   │   ├── trip-planner.ts
│   │   │   └── ar-interaction-guidance.ts
│   │   └── genkit.ts            # Genkit configuration
│   ├── app/                     # Next.js app directory
│   │   ├── api/                 # API routes
│   │   │   ├── translate/       # Translation API
│   │   │   └── set-gemini-key/  # API key management
│   │   ├── monuments/           # Monument pages
│   │   ├── trip-planner/        # Trip planner feature
│   │   ├── game/                # Monument placement game
│   │   └── explore/             # Explore page
│   ├── components/              # React components
│   │   ├── ai/                  # AI-related components
│   │   ├── layout/              # Layout components
│   │   └── ui/                  # UI components (shadcn/ui)
│   ├── hooks/                   # Custom React hooks
│   │   └── use-translate.ts     # Translation hook
│   ├── lib/                     # Utility functions
│   │   ├── monuments.ts         # Monument data
│   │   └── languages.ts         # Language options
│   └── types/                   # TypeScript types
├── public/                      # Static assets
│   ├── models/                  # 3D models
│   └── images/                  # Images
├── .env.example                 # Environment variables template
├── DEPLOYMENT.md                # Deployment guide
└── package.json                 # Dependencies
```

## 🛠️ Technologies Used

- **Framework**: Next.js 14.2.6
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **AI**: Google Gemini via Genkit
- **3D Viewer**: model-viewer
- **Maps**: Google Maps API
- **Forms**: React Hook Form + Zod
- **State Management**: React Hooks

## 🌐 Features in Detail

### Translation System

The translation feature uses Google Gemini AI to translate the entire website:

- Supports 40+ languages
- Caches translations in localStorage for performance
- Batch processing for efficient API usage
- Preserves UI elements and formatting

**Usage**: Click the language selector in the top-right corner

### Review System

Community-driven reviews with:

- Star ratings (1-5)
- Written reviews
- Pre-seeded reviews for popular monuments
- localStorage persistence
- Play Store-style rating display

### AI Trip Planner

Generate custom itineraries with:

- Multiple monument selection
- Travel mode preferences (Bus, Train, Car, Flight, Walking)
- Time availability (Half-day, Full-day, Multiple days)
- Budget levels (Low, Medium, High)
- Interest types (History, Architecture, Fun Facts, Photography)

### Cultural Chatbot

AI-powered assistant that:

- Answers questions about monuments
- Provides navigation suggestions
- Understands context and intent
- Offers helpful guidance

## 🐛 Troubleshooting

### Translation Not Working

1. Check that `GOOGLE_GENAI_API_KEY` is set
2. Verify API key has proper permissions
3. Check browser console for errors
4. Clear localStorage and try again

### Reviews Not Saving

1. Ensure localStorage is enabled in browser
2. Check browser console for errors
3. Try incognito mode to test
4. Clear site data and reload

### AI Features Failing

1. Verify API key is correctly set
2. Check Gemini API quota and billing
3. Review server logs for errors
4. Ensure internet connection is stable

### Build Errors

1. Delete `node_modules` and `.next` folders
2. Run `npm install` again
3. Check Node.js version (18.17.0+)
4. Verify all environment variables are set

## 📝 Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint
```

## 🚀 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:

- Vercel
- Netlify
- Docker
- Other platforms

## 🔒 Security

- API keys are never exposed to the client
- All API routes validate inputs
- Environment variables are used for sensitive data
- CORS is properly configured

## 📄 License

[Add your license here]

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📧 Support

For issues or questions:

- Check the troubleshooting section
- Review console logs for errors
- Open an issue on GitHub

## 🙏 Acknowledgments

- Google Gemini for AI capabilities
- shadcn/ui for beautiful components
- Next.js team for the amazing framework
- All contributors and testers

---

Built with ❤️ for preserving and promoting Indian cultural heritage
