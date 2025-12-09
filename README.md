# 🔥 FlavorFind

<div align="center">

![FlavorFind](https://img.shields.io/badge/FlavorFind-Recipe%20Discovery-FF6B35?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48Y2lyY2xlIGN4PSIyNTYiIGN5PSIyNTYiIHI9IjI0MCIgZmlsbD0iIzBEMTExNyIvPjxwYXRoIGQ9Ik0yNTYgNDIwYy04OC40IDAtMTYwLTcxLjYtMTYwLTE2MCAwLTcwIDQ1LTEzMCAxMDgtMTUyIDgtMi44IDE2IDQgMTQgMTIuNS02IDI1LTIgNTIgMTIgNzUgMTQgMjMgMzYgNDAgNjIgNDggOCAyLjUgMTIgMTIgOCAxOS0yMCAzNS0xNSA3OCAxMiAxMDggMjcgMzAgNjggNDIgMTA2IDMyIDEwLTIuNiAxOCA2IDE2IDE2LTEyIDYwLTY2IDEwMS41LTEyOCAxMDEuNXoiIGZpbGw9IiNGRjZCMzUiLz48L3N2Zz4=)
![Version](https://img.shields.io/badge/version-1.0.0-2EC4B6?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-F7C59F?style=for-the-badge)

**Discover Your Next Culinary Adventure**

A beautiful, modern recipe discovery app with a premium dark glassmorphism design. Search recipes from around the world, explore by category, and find your next favorite dish.

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Tech Stack](#-tech-stack) • [API Setup](#-api-setup)

</div>

---

## ✨ Features

### 🎨 Premium Design
- **Dark Glassmorphism Theme** - Sleek, modern UI with frosted glass effects
- **Light/Dark Mode** - Toggle between themes with preference saving
- **Animated Background** - Floating particle effects for visual appeal
- **Responsive Design** - Perfect on desktop, tablet, and mobile

### 🔍 Smart Search
- **Global Cuisine Detection** - Auto-detects Indian, Chinese, Mexican, Italian, Japanese, Thai, Korean, Greek, French, and Middle Eastern dishes
- **Category Filters** - Quick filters for Breakfast, Lunch, Dinner, Dessert, Vegetarian, and Quick Meals
- **Auto-Scroll** - Smoothly scrolls to results when searching

### 📖 Recipe Details
- **Dedicated Recipe Pages** - Full recipe info within the app
- **Ingredients List** - Clear, organized ingredient breakdown
- **Step-by-Step Instructions** - Easy to follow cooking steps
- **Nutrition Info** - Calories, protein, carbs, and fat per serving
- **Diet Tags** - Vegan, gluten-free, and other dietary labels

### 🔗 Share & More
- **Social Sharing** - Share recipes on WhatsApp, Twitter, and Facebook
- **Print Recipe** - Printer-friendly recipe view
- **Quick Preview Modal** - Preview recipes without leaving the page

---

## 🎥 Demo

| Home Page | Recipe Details |
|:---------:|:--------------:|
| Dark theme with category filters | Full recipe with ingredients & instructions |

---

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/flavorfind.git
cd flavorfind
```

### 2. Set Up API Key

1. Get a free API key from [Spoonacular](https://spoonacular.com/food-api/console)
2. Copy the example config file:
   ```bash
   cp config.example.js config.js
   ```
3. Add your API key to `config.js`:
   ```javascript
   const CONFIG = {
       API_KEY: 'your_api_key_here'
   };
   ```

### 3. Run the App

Simply open `index.html` in your browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using VS Code
# Install "Live Server" extension and click "Go Live"
```

> ⚠️ **Note:** Running from `file://` may cause CORS issues. Use a local server for best results.

---

## 💻 Tech Stack

| Technology | Purpose |
|:-----------|:--------|
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) | Structure |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) | Styling & Animations |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | Functionality |
| ![Spoonacular](https://img.shields.io/badge/Spoonacular-85EA2D?style=flat-square&logo=spoon&logoColor=black) | Recipe API |
| ![Font Awesome](https://img.shields.io/badge/Font_Awesome-339AF0?style=flat-square&logo=fontawesome&logoColor=white) | Icons |
| ![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=flat-square&logo=google&logoColor=white) | Typography (Outfit) |

---

## 🔑 API Setup

This app uses the [Spoonacular Food API](https://spoonacular.com/food-api).

### Getting Your API Key

1. Go to [Spoonacular API Console](https://spoonacular.com/food-api/console)
2. Sign up for a free account
3. Your API key will be available in the dashboard

### Free Tier Limits

- 150 requests/day
- Access to all endpoints
- No credit card required

---

## 📁 Project Structure

```
FlavorFind/
├── index.html          # Main page
├── recipe.html         # Recipe detail page
├── script.js           # Main JavaScript
├── style.css           # Styles & animations
├── favicon.svg         # App icon
├── config.js           # Your API key (gitignored)
├── config.example.js   # API key template
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

---

## 🎨 Color Palette

| Color | Hex | Usage |
|:------|:----|:------|
| 🟠 Primary | `#FF6B35` | Buttons, accents, links |
| 🟡 Secondary | `#F7C59F` | Highlights, badges |
| 🔵 Accent | `#2EC4B6` | Success states, tags |
| ⚫ Background | `#0D1117` | Dark theme base |
| ⬜ Text | `#F0F6FC` | Primary text |

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Abhinav**

- GitHub: [@Abhinav0314](https://github.com/Abhinav0314)
- Website: [abhinavv.dev](https://abhinavv.dev)

---

<div align="center">

Made with ❤️ and lots of ☕

⭐ Star this repo if you found it helpful!

</div>
