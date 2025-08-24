# Quiz Master - Interactive Quiz Game 🧠

A beautiful, modern quiz application built with HTML, CSS, and JavaScript that provides an engaging learning experience with multiple quiz categories. The app is now organized in a modular structure with separate files for each page.

## 🌟 Features

### 📱 Complete User Journey
- **Login Page**: Collect player information (nickname, gender, age)
- **Quiz Selection**: Choose from 3 different quiz categories
- **Loading Animation**: Engaging preparation screen
- **Interactive Quiz**: 10 questions with timer and progress tracking
- **Results Analysis**: Animated score calculation
- **Performance Feedback**: Visual charts and performance categories
- **Detailed Summary**: Complete breakdown of results

### 🎯 Quiz Categories
1. **General Knowledge** - Test your world knowledge
2. **Math Quiz** - Challenge your mathematical skills  
3. **Guess the Flag** - Identify countries by their flags

### 🎨 Modern Design
- Beautiful gradient backgrounds
- Glassmorphism UI elements
- Smooth animations and transitions
- Responsive design for all devices
- Interactive hover effects

### ⏱️ Game Features
- 30-second timer per question
- Progress bar tracking
- Real-time score calculation
- Performance categorization (Excellent/Good/Not Bad)
- Interactive charts using Chart.js
- Local storage for player data
- **Summary review**: View all correct answers after completing the quiz
- **Answer comparison**: See your answers vs correct answers
- **Learning opportunity**: Review questions you got wrong
- **Performance-based GIFs**: Different celebration animations based on score:
  - **Excellent (80%+)**: Trophy celebration with green theme
  - **Good (50-79%)**: Thumbs up celebration with blue theme  
  - **Encouragement (<50%)**: Motivational message with yellow theme

## 🚀 How to Use

### Getting Started
1. Open `index.html` in your web browser (it will auto-redirect to login)
2. Or directly open `login.html` to start
3. Fill in your nickname, gender, and age
4. Click "Start Quiz" to begin

### Playing the Game
1. **Choose a Quiz**: Select from General Knowledge, Math Quiz, or Guess the Flag
2. **Loading Screen**: Wait for the preparation animation
3. **Answer Questions**: 
   - Read each question carefully
   - Select your answer from 4 options
   - You have 30 seconds per question
   - Click "Next Question" to proceed
4. **Review Results**: 
   - See your score and performance
   - **Performance-based GIF appears** based on your score! 🎉
   - Click "View Correct Answers" to review all questions
   - Compare your answers with correct answers
   - Learn from your mistakes
4. **View Results**: See your score, performance feedback, and detailed analysis
5. **Summary**: Review your performance and get suggestions for improvement

### Performance Categories
- **🎉 Excellent (80%+)**: Outstanding performance with trophy icon
- **🙂 Good (50-79%)**: Well done with thumbs up icon  
- **🤔 Not Bad (<50%)**: Good effort with lightbulb icon

## 📁 File Structure

```
quiz-app/
├── index.html              # Main entry point (redirects to login)
├── login.html              # Login page
├── quiz-list.html          # Quiz selection page
├── loading.html            # Loading/preparation page
├── quiz.html               # Main quiz page
├── submit.html             # Quiz completion page
├── analysis.html           # Results analysis page
├── score.html              # Score display page
├── summary.html            # Final summary page
├── styles.css              # Complete CSS styling
├── js/
│   ├── login.js            # Login page functionality
│   ├── quiz-list.js        # Quiz selection functionality
│   ├── loading.js          # Loading animation functionality
│   ├── quiz.js             # Quiz logic and timer
│   ├── submit.js           # Submit functionality
│   ├── analysis.js         # Analysis animation
│   ├── score.js            # Score calculation and display
│   └── summary.js          # Summary page functionality
└── README.md               # This file
```

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic structure and form elements
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Object-oriented programming with classes
- **Chart.js**: Interactive data visualization
- **Font Awesome**: Beautiful icons
- **Google Fonts**: Poppins font family

### Microsoft Edge Optimizations
- **X-UA-Compatible**: Forces latest rendering engine
- **Hardware Acceleration**: CSS transforms for smooth animations
- **Backdrop-filter Fallbacks**: Alternative styling for older Edge versions
- **MIME Type Configuration**: Proper file type handling
- **Security Headers**: Enhanced security for Edge browser
- **PWA Support**: Web app manifest for better integration

### Key Features
- **Modular Architecture**: Each page has its own HTML and JavaScript file
- **Local Storage**: Saves player data between sessions
- **Timer System**: Automatic question progression
- **Score Calculation**: Real-time performance tracking
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Accessibility**: Proper form labels and keyboard navigation

### Browser Compatibility
- **Microsoft Edge** (fully optimized with compatibility fixes)
- Chrome (recommended)
- Firefox
- Safari

## 🎮 Quiz Content

### General Knowledge (10 questions)
- World capitals, planets, oceans
- Famous artists and historical events
- Science and geography facts

### Math Quiz (10 questions)
- Basic arithmetic operations
- Percentages and square roots
- Order of operations
- Fractions

### Guess the Flag (10 questions)
- Country flag identification
- Flag descriptions and characteristics
- Geographic knowledge

## 🔧 Customization

### Adding New Questions
Edit the `initializeQuizData()` method in the respective JavaScript files:

```javascript
{
    question: "Your question here?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: 0  // Index of correct answer (0-3)
}
```

### Styling Changes
- Modify colors in `styles.css`
- Update gradients and animations
- Adjust responsive breakpoints

### Adding New Quiz Categories
1. Add quiz data to `initializeQuizData()` in `quiz.js` and `score.js`
2. Create new quiz card in `quiz-list.html`
3. Update quiz names mapping in `summary.js`

## 📱 Mobile Experience

The app is fully responsive and optimized for:
- Touch interactions
- Mobile screen sizes
- Portrait and landscape orientations
- Fast loading times

## 🎯 Learning Objectives

This quiz app helps users:
- Test and improve their knowledge
- Practice time management skills
- Get immediate feedback on performance
- Track progress over multiple sessions
- Learn through interactive engagement

## 🚀 Future Enhancements

Potential improvements:
- Sound effects and background music
- Leaderboard system
- More quiz categories
- Difficulty levels
- Question randomization
- Social sharing features

## 📄 License

This project is open source and available under the MIT License.

---

**Enjoy learning with Quiz Master! 🎓✨** 