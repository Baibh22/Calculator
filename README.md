# 🧮 Scientific Calculator

A modern, interactive scientific calculator built with vanilla HTML, CSS, and JavaScript. Features a sleek glass-morphism design with comprehensive mathematical functionality.

## 🚀 Live Demo

[View Live Demo](https://your-username.github.io/scientific-calculator) *(Update this link after deployment)*

## ✨ Features

### Core Functionality
- ✅ Basic arithmetic operations (+, -, ×, ÷)
- ✅ Scientific functions (sin, cos, tan, log, ln, √, x^y, x!)
- ✅ Mathematical constants (π, e)
- ✅ Parentheses support for complex calculations
- ✅ Sign toggle and memory functions

### User Experience
- 🎨 Modern glass-morphism UI design
- 📱 Fully responsive (mobile & desktop)
- ⌨️ Complete keyboard support
- 🔄 Real-time calculation history
- ⚡ Smooth animations and transitions
- 🚫 Comprehensive error handling

### Technical Highlights
- 🏗️ Object-oriented JavaScript architecture
- 🎯 Floating-point precision handling
- 📐 Automatic scientific notation for large numbers
- 🔒 Input validation and error prevention
- 🌐 Cross-browser compatibility

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with gradients, blur effects, and animations
- **Vanilla JavaScript** - ES6+ features, classes, and modern syntax
- **Node.js** - Local development server

## 📦 Installation & Setup

### Option 1: Direct Browser Access
```bash
# Clone the repository
git clone https://github.com/your-username/scientific-calculator.git
cd scientific-calculator

# Open directly in browser
open index.html
```

### Option 2: Local Server (Recommended)
```bash
# Using Node.js server
node server.js

# Or using Python
python -m http.server 8000

# Or using any static server
npx serve .
```

Then visit `http://localhost:8000`

## 🎯 Usage Examples

### Basic Operations
```
5 + 3 × 2 = 11
(10 + 5) ÷ 3 = 5
```

### Scientific Functions
```
sin(30) = 0.5
log(100) = 2
√16 = 4
2^8 = 256
5! = 120
```

### Constants
```
π × 2 = 6.283...
e^2 = 7.389...
```

## 🏗️ Project Structure

```
scientific-calculator/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
├── server.js           # Node.js development server
├── README.md           # Project documentation
└── .gitignore          # Git ignore rules
```

## 🎨 Design Features

- **Glass-morphism Effect**: Translucent elements with backdrop blur
- **Gradient Backgrounds**: Beautiful purple-blue color schemes
- **Responsive Grid Layout**: Adapts to different screen sizes
- **Hover Animations**: Interactive button feedback
- **Error States**: Visual feedback for invalid operations

## 🧪 Key Technical Implementations

### Calculator Class Architecture
```javascript
class ScientificCalculator {
    constructor() {
        // Initialize state management
    }
    
    performCalculation() {
        // Handle mathematical operations
    }
    
    formatResult(result) {
        // Precision handling and formatting
    }
}
```

### Error Handling
- Division by zero protection
- Invalid input validation
- Mathematical domain checking (e.g., negative square roots)
- Automatic error recovery

### Precision Management
- Floating-point arithmetic corrections
- Scientific notation for extreme values
- Factorial limits for performance

## 🌟 Future Enhancements

- [ ] Memory functions (M+, M-, MR, MC)
- [ ] Calculation history persistence
- [ ] Theme customization
- [ ] Unit conversions
- [ ] Graphing capabilities
- [ ] Keyboard shortcuts help

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

**[Your Name]**
- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/your-profile)
- Email: your.email@example.com

---

⭐ If you found this project helpful, please give it a star!