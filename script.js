// Quiz App JavaScript
class QuizApp {
    constructor() {
        this.currentPage = 'loginPage';
        this.playerData = {};
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.timer = null;
        this.timeLeft = 10;
        this.score = 0;
        this.quizData = this.initializeQuizData();

        this.initializeEventListeners();
        this.loadPlayerData();
    }

    // Initialize quiz data for all three categories
    initializeQuizData() {
        return {
            general: [{
                    question: "What is the capital of France?",
                    options: ["London", "Berlin", "Paris", "Madrid"],
                    correct: 2
                },
                {
                    question: "Which planet is known as the Red Planet?",
                    options: ["Venus", "Mars", "Jupiter", "Saturn"],
                    correct: 1
                },
                {
                    question: "What is the largest ocean on Earth?",
                    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                    correct: 3
                },
                {
                    question: "Who painted the Mona Lisa?",
                    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                    correct: 2
                },
                {
                    question: "What is the chemical symbol for gold?",
                    options: ["Ag", "Au", "Fe", "Cu"],
                    correct: 1
                },
                {
                    question: "Which year did World War II end?",
                    options: ["1943", "1944", "1945", "1946"],
                    correct: 2
                },
                {
                    question: "What is the main component of the sun?",
                    options: ["Liquid lava", "Molten iron", "Hydrogen gas", "Solid rock"],
                    correct: 2
                },
                {
                    question: "Which country is home to the kangaroo?",
                    options: ["New Zealand", "South Africa", "Australia", "India"],
                    correct: 2
                },
                {
                    question: "What is the largest mammal in the world?",
                    options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                    correct: 1
                },
                {
                    question: "How many continents are there on Earth?",
                    options: ["5", "6", "7", "8"],
                    correct: 2
                }
            ],
            math: [{
                    question: "What is 15 + 27?",
                    options: ["40", "42", "43", "41"],
                    correct: 1
                },
                {
                    question: "What is 8 × 9?",
                    options: ["70", "72", "74", "76"],
                    correct: 1
                },
                {
                    question: "What is 100 ÷ 4?",
                    options: ["20", "25", "30", "35"],
                    correct: 1
                },
                {
                    question: "What is 13 - 7?",
                    options: ["5", "6", "7", "8"],
                    correct: 1
                },
                {
                    question: "What is 5² (5 squared)?",
                    options: ["10", "15", "20", "25"],
                    correct: 3
                },
                {
                    question: "What is 3 × 4 + 2?",
                    options: ["12", "14", "16", "18"],
                    correct: 1
                },
                {
                    question: "What is 20% of 50?",
                    options: ["5", "10", "15", "20"],
                    correct: 1
                },
                {
                    question: "What is the square root of 16?",
                    options: ["2", "4", "6", "8"],
                    correct: 1
                },
                {
                    question: "What is 7 + 8 × 2?",
                    options: ["22", "23", "30", "32"],
                    correct: 1
                },
                {
                    question: "What is 1/2 + 1/4?",
                    options: ["1/6", "2/6", "3/4", "3/6"],
                    correct: 2
                }
            ],
            flags: [{
                    question: "Which country's flag has a red maple leaf on a white background?",
                    options: ["USA", "Canada", "Australia", "New Zealand"],
                    correct: 1
                },
                {
                    question: "Which country's flag has a red circle on a white background?",
                    options: ["China", "Japan", "South Korea", "Vietnam"],
                    correct: 1
                },
                {
                    question: "Which country's flag has a Union Jack in the corner?",
                    options: ["Australia", "New Zealand", "Both A and B", "Neither"],
                    correct: 2
                },
                {
                    question: "Which country's flag has five stars on a red background?",
                    options: ["Vietnam", "China", "North Korea", "Laos"],
                    correct: 1
                },
                {
                    question: "Which country's flag has a green background with a white crescent and star?",
                    options: ["Pakistan", "Turkey", "Algeria", "Malaysia"],
                    correct: 1
                },
                {
                    question: "Which country's flag has three horizontal stripes: red, white, and blue?",
                    options: ["France", "Netherlands", "Russia", "All of the above"],
                    correct: 3
                },
                {
                    question: "Which country's flag has a yellow cross on a blue background?",
                    options: ["Sweden", "Norway", "Finland", "Denmark"],
                    correct: 0
                },
                {
                    question: "Which country's flag has a red background with a yellow star?",
                    options: ["Vietnam", "China", "North Korea", "Laos"],
                    correct: 1
                },
                {
                    question: "Which country's flag has a white cross on a red background?",
                    options: ["Switzerland", "Austria", "Poland", "Monaco"],
                    correct: 0
                },
                {
                    question: "Which country's flag has a green background with a red circle?",
                    options: ["Bangladesh", "Pakistan", "India", "Sri Lanka"],
                    correct: 0
                }
            ]
        };
    }

    // Initialize all event listeners
    initializeEventListeners() {
        // Login form
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Quiz selection
        document.querySelectorAll('.quiz-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const quizType = e.currentTarget.dataset.quiz;
                this.selectQuiz(quizType);
            });
        });

        // Start quiz button
        document.getElementById('startQuizBtn').addEventListener('click', () => {
            this.startQuiz();
        });

        // Next question button
        document.getElementById('nextBtn').addEventListener('click', () => {
            this.nextQuestion();
        });

        // Submit quiz button
        document.getElementById('submitBtn').addEventListener('click', () => {
            this.submitQuiz();
        });

        // View summary button
        document.getElementById('viewSummaryBtn').addEventListener('click', () => {
            this.showSummary();
        });

        // Play again button
        document.getElementById('playAgainBtn').addEventListener('click', () => {
            this.playAgain();
        });

        // Exit button
        document.getElementById('exitBtn').addEventListener('click', () => {
            this.exitToHome();
        });
    }

    // Handle login form submission
    handleLogin() {
        const nickname = document.getElementById('nickname').value.trim();
        const gender = document.getElementById('gender').value;
        const age = parseInt(document.getElementById('age').value);

        if (!nickname || !gender || !age) {
            alert('Please fill in all fields');
            return;
        }

        this.playerData = { nickname, gender, age };
        localStorage.setItem('playerData', JSON.stringify(this.playerData));

        this.showPage('quizListPage');
        document.getElementById('playerName').textContent = nickname;
    }

    // Load player data from localStorage
    loadPlayerData() {
        const savedData = localStorage.getItem('playerData');
        if (savedData) {
            this.playerData = JSON.parse(savedData);
            document.getElementById('playerName').textContent = this.playerData.nickname;
        }
    }

    // Select a quiz type
    selectQuiz(quizType) {
        this.currentQuiz = quizType;
        this.showPage('loadingPage');
        this.startLoadingAnimation();
    }

    // Start loading animation
    startLoadingAnimation() {
        const loadingTexts = [
            'Get Ready!',
            'Preparing Questions...',
            'Loading Quiz...',
            'Almost There...'
        ];

        let textIndex = 0;
        const loadingText = document.getElementById('loadingText');
        const loadingSubtext = document.getElementById('loadingSubtext');
        const startBtn = document.getElementById('startQuizBtn');

        const textInterval = setInterval(() => {
            loadingText.textContent = loadingTexts[textIndex];
            textIndex = (textIndex + 1) % loadingTexts.length;
        }, 1000);

        setTimeout(() => {
            clearInterval(textInterval);
            loadingText.textContent = 'Ready to Start!';
            loadingSubtext.textContent = 'Click the button below to begin';
            startBtn.style.display = 'inline-flex';
        }, 4000);
    }

    // Start the quiz
    startQuiz() {
        this.currentQuestionIndex = 0;
        this.answers = [];
        this.score = 0;
        this.showPage('quizPage');
        this.loadQuestion();
    }

    // Load current question
    loadQuestion() {
        const questions = this.quizData[this.currentQuiz];
        const question = questions[this.currentQuestionIndex];

        // Update progress
        const progress = ((this.currentQuestionIndex + 1) / questions.length) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;
        document.getElementById('questionNumber').textContent = `Question ${this.currentQuestionIndex + 1} of ${questions.length}`;

        // Set question text
        document.getElementById('questionText').textContent = question.question;

        // Create options
        const optionsContainer = document.getElementById('optionsContainer');
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.innerHTML = `
                <input type="radio" name="answer" id="option${index}" value="${index}">
                <label for="option${index}">${option}</label>
            `;

            optionDiv.addEventListener('click', () => {
                this.selectOption(index);
            });

            optionsContainer.appendChild(optionDiv);
        });

        // Reset timer
        this.startTimer();

        // Disable next button
        document.getElementById('nextBtn').disabled = true;
    }

    // Select an option
    selectOption(optionIndex) {
        // Remove previous selections
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
        });

        // Select new option
        document.querySelectorAll('.option')[optionIndex].classList.add('selected');
        document.querySelector(`#option${optionIndex}`).checked = true;

        // Enable next button
        document.getElementById('nextBtn').disabled = false;

        // Store answer
        this.answers[this.currentQuestionIndex] = optionIndex;
    }

    // Start timer for current question
    startTimer() {
        this.timeLeft = 10;
        document.getElementById('timer').textContent = this.timeLeft;

        if (this.timer) clearInterval(this.timer);

        this.timer = setInterval(() => {
            this.timeLeft--;
            document.getElementById('timer').textContent = this.timeLeft;

            if (this.timeLeft <= 0) {
                clearInterval(this.timer);
                this.nextQuestion();
            }
        }, 1000);
    }

    // Move to next question
    nextQuestion() {
        if (this.timer) clearInterval(this.timer);

        const questions = this.quizData[this.currentQuiz];

        if (this.currentQuestionIndex < questions.length - 1) {
            this.currentQuestionIndex++;
            this.loadQuestion();
        } else {
            this.showPage('submitPage');
        }
    }

    // Submit quiz and start analysis
    submitQuiz() {
        this.calculateScore();
        this.showPage('analysisPage');
        this.startAnalysis();
    }

    // Calculate final score
    calculateScore() {
        const questions = this.quizData[this.currentQuiz];
        this.score = 0;

        this.answers.forEach((answer, index) => {
            if (answer === questions[index].correct) {
                this.score++;
            }
        });
    }

    // Start analysis animation
    startAnalysis() {
        const progressFill = document.getElementById('analysisProgressFill');
        const progressText = document.getElementById('analysisProgressText');
        let progress = 0;

        const analysisInterval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;

            progressFill.style.width = `${progress}%`;
            progressText.textContent = `${Math.round(progress)}%`;

            if (progress >= 100) {
                clearInterval(analysisInterval);
                setTimeout(() => {
                    this.showPage('scorePage');
                    this.displayScore();
                }, 500);
            }
        }, 200);
    }

    // Display score and performance
    displayScore() {
        const questions = this.quizData[this.currentQuiz];
        const percentage = Math.round((this.score / questions.length) * 100);
        const incorrect = questions.length - this.score;

        // Update score display
        document.getElementById('scorePercentage').textContent = `${percentage}%`;
        document.getElementById('correctAnswers').textContent = this.score;
        document.getElementById('scoreText').textContent = `Score: ${this.score}/${questions.length}`;

        // Set performance feedback
        const performanceIcon = document.getElementById('performanceIcon');
        const performanceTitle = document.getElementById('performanceTitle');
        const performanceMessage = document.getElementById('performanceMessage');

        if (percentage >= 80) {
            performanceIcon.className = 'performance-icon excellent';
            performanceIcon.innerHTML = '<i class="fas fa-trophy"></i>';
            performanceTitle.textContent = 'Excellent! 🎉';
            performanceMessage.textContent = 'Outstanding performance! You really know your stuff!';
        } else if (percentage >= 50) {
            performanceIcon.className = 'performance-icon good';
            performanceIcon.innerHTML = '<i class="fas fa-thumbs-up"></i>';
            performanceTitle.textContent = 'Good! 🙂';
            performanceMessage.textContent = 'Well done! Keep practicing to improve further.';
        } else {
            performanceIcon.className = 'performance-icon not-bad';
            performanceIcon.innerHTML = '<i class="fas fa-lightbulb"></i>';
            performanceTitle.textContent = 'Not Bad! 🤔';
            performanceMessage.textContent = 'Good effort! Try again to improve your score.';
        }

        // Create chart
        this.createScoreChart(percentage, incorrect);
    }

    // Create score chart using Chart.js
    createScoreChart(correct, incorrect) {
        const ctx = document.getElementById('scoreChart').getContext('2d');

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Correct', 'Incorrect'],
                datasets: [{
                    data: [correct, incorrect],
                    backgroundColor: ['#28a745', '#dc3545'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            font: {
                                size: 14,
                                family: 'Poppins'
                            }
                        }
                    }
                }
            }
        });
    }

    // Show summary page
    showSummary() {
        const questions = this.quizData[this.currentQuiz];
        const percentage = Math.round((this.score / questions.length) * 100);
        const incorrect = questions.length - this.score;

        // Update summary data
        document.getElementById('correctCount').textContent = this.score;
        document.getElementById('incorrectCount').textContent = incorrect;

        // Set quiz type and date
        const quizNames = {
            general: 'General Knowledge',
            math: 'Math Quiz',
            flags: 'Guess the Flag'
        };
        document.getElementById('quizType').textContent = quizNames[this.currentQuiz];
        document.getElementById('quizDate').textContent = new Date().toLocaleDateString();

        // Set performance category
        const categoryBadge = document.getElementById('categoryBadge');
        const categoryText = document.getElementById('categoryText');

        if (percentage >= 80) {
            categoryBadge.className = 'category-badge excellent';
            categoryText.textContent = 'Excellent';
        } else if (percentage >= 50) {
            categoryBadge.className = 'category-badge good';
            categoryText.textContent = 'Good';
        } else {
            categoryBadge.className = 'category-badge not-bad';
            categoryText.textContent = 'Not Bad';
        }

        // Set suggestions
        const suggestionText = document.getElementById('suggestionText');
        if (percentage >= 80) {
            suggestionText.textContent = 'Excellent work! Try the Math Quiz for a new challenge!';
        } else if (percentage >= 50) {
            suggestionText.textContent = 'Good job! Practice more to reach excellence!';
        } else {
            suggestionText.textContent = 'Keep practicing! Try the General Knowledge quiz for easier questions.';
        }

        this.showPage('summaryPage');
    }

    // Play again functionality
    playAgain() {
        this.showPage('quizListPage');
    }

    // Exit to home
    exitToHome() {
        this.showPage('loginPage');
        // Clear form
        document.getElementById('loginForm').reset();
    }

    // Show specific page
    showPage(pageId) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Show target page
        document.getElementById(pageId).classList.add('active');
        this.currentPage = pageId;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});