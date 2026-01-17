# 💱 Currency Converter

A modern, responsive currency converter web application with real-time exchange rates for 20+ currencies. Built with vanilla JavaScript, featuring Apple-inspired UI design.

## ✨ Features

- **20+ Currencies**: Convert between major world currencies including USD, EUR, TRY, CNY, GBP, JPY, and more
- **Real-time Rates**: Live exchange rates from ExchangeRate API
- **Auto-convert**: Instant conversion as you type
- **Mobile-First**: Fully responsive design optimized for all devices
- **Apple UI/UX**: Modern, minimalist design inspired by Apple's design language
- **PWA Support**: Installable Progressive Web App with offline caching
- **Fast & Optimized**: Optimized for performance with Cloudflare Pages

## 🚀 Deployment to Cloudflare Pages

### Option 1: Git Integration (Recommended)

1. **Create a Git Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Navigate to **Pages** → **Create a project**
   - Connect your Git repository (GitHub, GitLab, or Bitbucket)
   - Configure build settings:
     - **Framework preset**: None (or Static Site)
     - **Build command**: (leave empty - static site)
     - **Build output directory**: `/` (root)
   - Click **Save and Deploy**

### Option 2: Direct Upload

1. **Install Wrangler CLI** (optional)
   ```bash
   npm install -g wrangler
   ```

2. **Deploy via Wrangler**
   ```bash
   wrangler pages deploy . --project-name=currency-converter
   ```

3. **Or use Cloudflare Dashboard**
   - Go to Cloudflare Pages dashboard
   - Click **Create a project** → **Upload assets**
   - Drag and drop your project folder
   - Deploy

### Option 3: Via Cloudflare Dashboard (Web Upload)

1. Go to [Cloudflare Pages Dashboard](https://dash.cloudflare.com/)
2. Click **Create a project** → **Upload assets**
3. Drag and drop all project files
4. Click **Deploy site**

## 📁 Project Structure

```
currency-converter/
├── index.html          # Main HTML file
├── style.css           # Styles with Apple UI design
├── script.js           # Application logic
├── manifest.json       # PWA manifest
├── service-worker.js   # Service worker for caching
├── _headers            # Cloudflare Pages headers config
├── robots.txt          # SEO robots file
└── README.md           # This file
```

## ⚙️ Configuration

### Custom Domain

1. In Cloudflare Pages dashboard, go to your project
2. Click **Custom domains**
3. Add your domain
4. Update DNS records as instructed

### Environment Variables

No environment variables required - the app uses a public API.

## 🔧 Optimizations Included

- **Compression**: Cloudflare automatically compresses assets
- **Caching**: Optimized cache headers for static assets
- **Security Headers**: CSP, X-Frame-Options, etc.
- **PWA Support**: Offline functionality with service worker
- **SEO**: Meta tags, Open Graph, Twitter Cards
- **Performance**: Preload critical resources, optimized assets

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security

- Content Security Policy (CSP)
- XSS Protection headers
- Frame protection
- Secure API communication

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to submit issues or pull requests!

## 📞 Support

For issues or questions, please open an issue on the repository.

---

**Built with ❤️ using vanilla JavaScript and Cloudflare Pages**
