# Brand Graphic Generator

A modern web application built with P5.js that generates unique brand graphics with customizable elements. Perfect for creating visual assets for branding, social media, and design projects.

## Features

### 🎨 Canvas Customization
- **Multiple Canvas Sizes**: Choose from 1000x1000, 900x600, or 390x844 pixels
- **Background Options**: Black, White, Violet, or upload your own image
- **Stroke Colors**: Black, White, or Violet stroke options

### 🎲 Random Generation
- **Shuffle/Refresh**: Generate new random graphics with one click
- **Dynamic Elements**: Randomly positioned circles and rounded rectangles
- **Intersecting Lines**: Additional complexity with random intersecting lines
- **Variable Stroke Weights**: Random stroke thickness for visual variety

### 💾 Export Functionality
- **PNG Download**: High-quality PNG export with timestamped filenames
- **Full Resolution**: Downloads at the exact canvas size you've selected

## How to Use

1. **Open the Application**: Open `index.html` in your web browser
2. **Select Canvas Size**: Choose from the dropdown menu
3. **Choose Background**: Select a color or upload an image
4. **Pick Stroke Color**: Select the color for your graphic elements
5. **Generate Graphics**: Click "Shuffle/Refresh" to create new designs
6. **Download**: Click "Download PNG" to save your creation

## Technical Details

### Graphic Elements
- **Circles**: Randomly sized and positioned circles
- **Rounded Rectangles**: Rectangles with 5% corner radius for modern look
- **Intersecting Lines**: Random lines that add complexity and movement
- **Stroke Variations**: Random stroke weights between 1-8 pixels

### Color Palette
- **Black**: #000000
- **White**: #FFFFFF  
- **Violet**: #7B2EFF

### Browser Compatibility
- Modern browsers with HTML5 Canvas support
- P5.js library (loaded via CDN)
- No additional dependencies required

## File Structure

```
VPSGenerator/
├── index.html          # Main HTML file
├── style.css           # Modern CSS styling
├── script.js           # P5.js sketch and interactions
└── README.md           # This file
```

## Getting Started

1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start creating unique brand graphics!

## Customization

The application is designed to be easily customizable:

- **Add More Colors**: Modify the color options in the HTML selectors
- **Change Canvas Sizes**: Add new size options to the canvas size dropdown
- **Modify Graphics**: Edit the `drawGraphicElements()` function in `script.js`
- **Styling**: Customize the appearance by modifying `style.css`

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is open source and available under the MIT License.

---

**Created with ❤️ using P5.js**
