# DSA Tracker

A modern, production-ready DSA (Data Structures & Algorithms) problem tracking application built with Next.js 16, React 19, and TypeScript.

## 🚀 Features

- **Modern UI**: Clean, dark theme inspired by Linear, Vercel, and GitHub
- **Performance Optimized**: Built with production best practices
- **AI-Powered**: Integrated AI assistant for problem explanations and hints
- **Responsive Design**: Works seamlessly across all devices
- **Type-Safe**: Full TypeScript coverage with strict mode
- **Accessible**: WCAG compliant with proper ARIA labels
- **State Management**: Efficient Zustand store with selectors
- **Error Boundaries**: Comprehensive error handling

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand
- **AI Integration**: OpenAI API
- **Font**: Inter (optimized with next/font)

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dsa-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Add your OpenAI API key:
```env
OPENAI_API_KEY=your_api_key_here
```

> **Note**: The AI features require a valid OpenAI API key. If you don't have one, you can still use the app for problem tracking without AI features.

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🤖 AI Features

The app includes AI-powered features for DSA problem assistance:

- **Problem Explanation**: Get detailed explanations with intuition, brute force, optimal approaches, and patterns
- **Hints**: Receive helpful hints without full solutions
- **Pattern Recognition**: Identify common DSA patterns in problems

### OpenAI API Configuration

1. Get an API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Add it to your `.env.local` file
3. The app uses GPT-3.5-turbo for cost-effective AI assistance

### Troubleshooting AI Features

**"AI service temporarily unavailable due to quota limits"**
- Your OpenAI account has exceeded its usage quota
- Check your [OpenAI usage dashboard](https://platform.openai.com/usage)
- Upgrade your plan or wait for quota reset

**"AI service configuration error"**
- Check that your `OPENAI_API_KEY` is correctly set in `.env.local`
- Ensure the API key is valid and has sufficient permissions

## 🏗️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking
- `npm run test` - Run Jest tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report
- `npm run analyze` - Analyze bundle size

## 🏭 Production Optimizations

### Performance Features
- **Code Splitting**: Automatic route-based code splitting
- **Bundle Analysis**: Webpack bundle analyzer integration
- **Image Optimization**: Next.js automatic image optimization
- **Font Optimization**: Self-hosted Inter font with next/font
- **CSS Optimization**: Tailwind CSS purging and minification

### Security Features
- **Security Headers**: X-Frame-Options, X-Content-Type-Options
- **Type Safety**: Strict TypeScript configuration
- **Input Validation**: Comprehensive form validation
- **Error Boundaries**: Graceful error handling

### Accessibility Features
- **WCAG Compliance**: Proper ARIA labels and roles
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Semantic HTML structure
- **Focus Management**: Proper focus indicators

## 🧪 Testing

The application includes a comprehensive testing setup:

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 📊 Bundle Analysis

To analyze the bundle size:

```bash
npm run analyze
```

This will generate a `analyze/client.html` file with detailed bundle analysis.

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The application is optimized for deployment on any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- Self-hosted with Docker

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Zustand](https://zustand-demo.pmnd.rs/) - State management
- [OpenAI](https://openai.com/) - AI assistance
- [Inter Font](https://rsms.me/inter/) - Typography
