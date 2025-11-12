# Figma Design - Interactive Multi-Page Website

This project contains HTML, CSS, and JavaScript code generated from your Figma design with three interactive pages.

## 📁 Files

- `index.html` - Main HTML structure with all three pages
- `styles.css` - Complete styling matching the Figma design
- `script.js` - Navigation and interaction logic

## ✨ Features

### Navigation
- **Click Navigation**: Click on "text test" links to navigate between pages
- **Button Navigation**: Use the navigation buttons in the top-right corner
- **Keyboard Navigation**: 
  - Arrow keys (←/→ or ↑/↓) to navigate between pages
  - Number keys (1, 2, 3) to jump to specific pages
- **Touch/Swipe**: Swipe left/right on mobile devices
- **Browser History**: Back/forward buttons work correctly
- **URL Hash**: Pages are accessible via #pg1, #pg2, #pg3

### Pages
1. **Page 1 (pg1)**: White background with large house-fly image and text
2. **Page 2 (pg2)**: Brown/olive background (#575039) with text
3. **Page 3 (pg3)**: White background with smaller house-fly image, drawing, and text

### Design Features
- Smooth fade transitions between pages
- Hover effects on interactive elements
- Responsive design for different screen sizes
- Exact positioning and styling from Figma
- Custom 'Jacquard 12' font loaded from Google Fonts

## 🚀 Getting Started

1. Open `index.html` in a web browser
2. No build process or dependencies required
3. All assets are hosted remotely (valid for 7 days)

## 📱 Responsive Design

The site includes responsive breakpoints for:
- Desktop (1440px+): Full design as intended
- Tablet (768px - 1440px): Scaled layout
- Mobile (<768px): Optimized layout with adjusted text and image sizes

## 🎨 Customization

### Changing Colors
Edit the colors in `styles.css`:
- Background colors: `background` property in page styles
- Text color: `color` property in `.page-text`

### Changing Fonts
Modify the Google Fonts link in `index.html` and update `font-family` in `styles.css`

### Adjusting Transitions
Edit transition properties in `styles.css` and `script.js`

## 🔧 Technical Details

- Pure HTML/CSS/JavaScript (no frameworks required)
- CSS transitions for smooth page changes
- Event delegation for efficient event handling
- History API for proper browser navigation
- Touch event support for mobile devices
- Image preloading for smooth experience

## 📝 Notes

- Images are hosted on Figma's CDN and expire after 7 days
- After expiration, download images and update URLs in HTML
- All positioning values match the Figma design exactly
- Font sizes and spacing are preserved from the original design

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Prototype Interactions

The code implements the prototype navigation flow:
- Page 1 → Page 2 (click text)
- Page 2 → Page 3 (click text)
- Page 3 → Page 1 (click text, completing the loop)

## 📄 License

This code was generated from your Figma design and is yours to use as needed.
