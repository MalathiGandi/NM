# 💕 Marriage Proposal Website

A beautiful, romantic website designed to help you propose to the one you love! This single-page application features stunning animations, romantic quotes, and an interactive experience that will surely impress your partner.

## ✨ Features

- **Beautiful UI Design**: Romantic gradient background with animated stars and floating hearts
- **Quote Carousel**: Rotating romantic quotes that change automatically
- **Interactive Elements**: 
  - Smooth scrolling animations
  - Hover effects on all interactive elements
  - Click effects with sparkles
  - Parallax effects on mouse movement
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Special Interactions**:
  - The "No" button becomes playful and moves around when clicked
  - Celebration fireworks and animations when "Yes" is clicked
  - Touch/swipe support for mobile devices
- **Romantic Content**: Beautiful quotes and messages throughout the experience

## 📁 Files Structure

```
NM/
├── index.html          # Main HTML structure
├── style.css           # Complete styling with animations
├── script.js           # Interactive JavaScript functionality
└── README.md           # This file
```

## 🚀 Easy Deployment Options

### Option 1: Direct File Sharing
The simplest way - just share the files!
1. Put all 3 files (index.html, style.css, script.js) in a folder
2. Zip the folder
3. Send it via email, WhatsApp, or any messaging app
4. Your partner can unzip and open index.html in any browser

### Option 2: Free Hosting (GitHub Pages)
1. Create a free GitHub account
2. Create a new repository (make it public)
3. Upload the 3 files to the repository
4. Go to Settings → Pages
5. Select "Deploy from a branch" and "main"
6. Your site will be live at: `https://yourusername.github.io/repository-name`

### Option 3: Free Hosting (Netlify)
1. Go to netlify.com and create a free account
2. Drag and drop your folder containing the 3 files
3. Your site will be instantly live with a random URL
4. You can customize the URL if needed

### Option 4: Free Hosting (Vercel)
1. Go to vercel.com and create a free account
2. Connect your GitHub repository or upload files directly
3. Your site will be deployed automatically

### Option 5: Local Testing
To test the website locally:
1. Open the `index.html` file in your web browser
2. Or use a local server:
   ```bash
   # If you have Python installed
   python -m http.server 8000
   
   # If you have Node.js installed
   npx serve .
   ```
3. Open `http://localhost:8000` in your browser

## 🎨 Customization Tips

### Personalize the Messages
Edit `index.html` to customize:
- The main title and subtitle
- Memory timeline items
- Proposal message
- Quotes in the carousel

### Change Colors
Edit `style.css` to modify:
- Background gradient colors
- Button colors
- Text colors
- Animation speeds

### Add Your Own Photos
In `index.html`, you can add photos by adding `<img>` tags:
```html
<img src="your-photo.jpg" alt="Our memory" style="width: 100%; border-radius: 10px;">
```

### Add Music
To add background music, add this to `index.html`:
```html
<audio id="background-music" loop>
    <source src="your-song.mp3" type="audio/mpeg">
</audio>
```

And add this to `script.js`:
```javascript
document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('background-music');
    music.volume = 0.3;
    music.play().catch(e => console.log('Autoplay prevented'));
});
```

## 📱 Mobile Features

- **Touch Support**: Swipe up to navigate to the proposal section
- **Responsive Design**: Adapts perfectly to all screen sizes
- **Mobile Optimized**: All animations work smoothly on mobile devices

## 🎯 How to Use

1. **Customize** the content with your personal messages and memories
2. **Test** the website by opening `index.html` in your browser
3. **Deploy** using any of the easy deployment options above
4. **Share** the URL with your partner when you're ready to propose!

## 💡 Pro Tips

- Test the website on multiple devices before the big moment
- Make sure you have a good internet connection if deploying online
- Consider having a backup plan (downloaded version) in case of technical issues
- The "No" button is designed to be playful - it will eventually encourage "Yes"!

## 💌 Message from the Creator

This website was created with love to help you create a magical moment. The combination of beautiful design, thoughtful interactions, and romantic content is designed to create an unforgettable proposal experience.

Good luck with your proposal! May this be the beginning of your beautiful forever together. 💕

---

*Made with ❤️ for love stories everywhere*
