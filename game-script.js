// Kids Educational Game - JavaScript Logic

// Game State
let currentGame = '';
let scores = {
    letters: 0,
    numbers: 0,
    colors: 0
};
let totalStars = 0;
let currentQuestion = {};
let correctAnswer = 0;

// Data
const lettersData = [
    { letter: 'A', emoji: '🍎', name: 'Apel' },
    { letter: 'B', emoji: '🏀', name: 'Bola' },
    { letter: 'C', emoji: '🐱', name: 'Cat/Kucing' },
    { letter: 'D', emoji: '🦆', name: 'Bebek' },
    { letter: 'E', emoji: '🥚', name: 'Telur (Egg)' },
    { letter: 'F', emoji: '🐸', name: 'Katak (Frog)' },
    { letter: 'G', emoji: '🍇', name: 'Anggur (Grape)' },
    { letter: 'H', emoji: '🏠', name: 'Rumah (House)' },
    { letter: 'I', emoji: '🍦', name: 'Es Krim' },
    { letter: 'J', emoji: '🕹️', name: 'Joystick' },
    { letter: 'K', emoji: '🔑', name: 'Kunci' },
    { letter: 'L', emoji: '🦁', name: 'Singa (Lion)' },
    { letter: 'M', emoji: '🌙', name: 'Bulan (Moon)' },
    { letter: 'N', emoji: '🥜', name: 'Kacang (Nut)' },
    { letter: 'O', emoji: '🍊', name: 'Jeruk (Orange)' },
    { letter: 'P', emoji: '🐧', name: 'Penguin' },
    { letter: 'Q', emoji: '👸', name: 'Ratu (Queen)' },
    { letter: 'R', emoji: '🚀', name: 'Roket' },
    { letter: 'S', emoji: '⭐', name: 'Bintang (Star)' },
    { letter: 'T', emoji: '🌳', name: 'Pohon (Tree)' },
    { letter: 'U', emoji: '☂️', name: 'Payung (Umbrella)' },
    { letter: 'V', emoji: '🎻', name: 'Biola (Violin)' },
    { letter: 'W', emoji: '🍉', name: 'Semangka' },
    { letter: 'X', emoji: '📦', name: 'Kotak (boX)' },
    { letter: 'Y', emoji: '🧶', name: 'Benang (Yarn)' },
    { letter: 'Z', emoji: '🦓', name: 'Zebra' }
];

const objectsEmojis = ['🍎', '🍌', '🍊', '🍇', '🍓', '🍒', '🍑', '🥝', '🍉', '🍍'];

const colorsData = [
    { name: 'Merah', hex: '#ef4444' },
    { name: 'Biru', hex: '#3b82f6' },
    { name: 'Kuning', hex: '#fbbf24' },
    { name: 'Hijau', hex: '#10b981' },
    { name: 'Orange', hex: '#f97316' },
    { name: 'Ungu', hex: '#a855f7' },
    { name: 'Pink', hex: '#ec4899' },
    { name: 'Coklat', hex: '#92400e' }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadStars();
    updateStarsDisplay();
});

// Save/Load Stars
function loadStars() {
    const saved = localStorage.getItem('totalStars');
    if (saved) {
        totalStars = parseInt(saved);
    }
}

function saveStars() {
    localStorage.setItem('totalStars', totalStars);
}

function updateStarsDisplay() {
    document.getElementById('totalStars').textContent = totalStars;
}

// Navigation
function startGame(gameType) {
    currentGame = gameType;
    
    // Hide home, show game
    document.getElementById('homeScreen').classList.remove('active');
    document.getElementById(gameType + 'Game').classList.add('active');
    
    // Generate first question
    generateQuestion(gameType);
}

function backToHome() {
    // Hide all games
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show home
    document.getElementById('homeScreen').classList.add('active');
    
    // Reset current game
    currentGame = '';
}

// Generate Questions
function generateQuestion(gameType) {
    // Clear previous feedback
    document.getElementById(gameType + 'Feedback').textContent = '';
    document.getElementById(gameType + 'Feedback').className = 'feedback';
    
    // Reset button states
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('correct', 'wrong');
        btn.disabled = false;
    });
    
    if (gameType === 'letters') {
        generateLetterQuestion();
    } else if (gameType === 'numbers') {
        generateNumberQuestion();
    } else if (gameType === 'colors') {
        generateColorQuestion();
    }
}

function generateLetterQuestion() {
    // Pick random letter
    const correct = lettersData[Math.floor(Math.random() * lettersData.length)];
    currentQuestion = correct;
    correctAnswer = 0;
    
    // Display question
    document.getElementById('currentLetter').textContent = correct.letter;
    document.getElementById('letterImage').textContent = correct.emoji;
    document.getElementById('imageLabel').textContent = correct.name;
    
    // Generate options
    const options = [correct];
    while (options.length < 4) {
        const random = lettersData[Math.floor(Math.random() * lettersData.length)];
        if (!options.includes(random)) {
            options.push(random);
        }
    }
    
    // Shuffle options
    for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
    }
    
    // Update correct answer index
    correctAnswer = options.indexOf(correct);
    
    // Display options
    const optionButtons = document.querySelectorAll('#lettersGame .option-btn');
    optionButtons.forEach((btn, index) => {
        btn.textContent = options[index].letter;
    });
}

function generateNumberQuestion() {
    // Random count 1-10
    const count = Math.floor(Math.random() * 10) + 1;
    correctAnswer = 0;
    
    // Pick random emoji
    const emoji = objectsEmojis[Math.floor(Math.random() * objectsEmojis.length)];
    
    // Display objects
    const container = document.getElementById('objectsContainer');
    container.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const obj = document.createElement('div');
        obj.className = 'object-item';
        obj.textContent = emoji;
        obj.style.animationDelay = (i * 0.1) + 's';
        container.appendChild(obj);
    }
    
    // Generate options
    const options = [count];
    while (options.length < 4) {
        const random = Math.floor(Math.random() * 10) + 1;
        if (!options.includes(random)) {
            options.push(random);
        }
    }
    
    // Shuffle
    for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
    }
    
    correctAnswer = options.indexOf(count);
    
    // Display options
    const optionButtons = document.querySelectorAll('#numbersGame .option-btn');
    optionButtons.forEach((btn, index) => {
        btn.textContent = options[index];
    });
}

function generateColorQuestion() {
    // Pick random color
    const correct = colorsData[Math.floor(Math.random() * colorsData.length)];
    currentQuestion = correct;
    correctAnswer = 0;
    
    // Display color
    document.getElementById('colorBox').style.backgroundColor = correct.hex;
    
    // Generate options
    const options = [correct];
    while (options.length < 4) {
        const random = colorsData[Math.floor(Math.random() * colorsData.length)];
        if (!options.includes(random)) {
            options.push(random);
        }
    }
    
    // Shuffle
    for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
    }
    
    correctAnswer = options.indexOf(correct);
    
    // Display options
    const optionButtons = document.querySelectorAll('#colorsGame .option-btn');
    optionButtons.forEach((btn, index) => {
        btn.textContent = options[index].name;
    });
}

// Check Answer
function checkAnswer(gameType, answerIndex) {
    const feedback = document.getElementById(gameType + 'Feedback');
    const optionButtons = document.querySelectorAll(`#${gameType}Game .option-btn`);
    const clickedButton = optionButtons[answerIndex];
    
    // Disable all buttons
    optionButtons.forEach(btn => btn.disabled = true);
    
    if (answerIndex === correctAnswer) {
        // Correct answer
        clickedButton.classList.add('correct');
        feedback.textContent = '🎉 Benar! Hebat!';
        feedback.className = 'feedback correct';
        
        // Add score
        scores[gameType]++;
        totalStars++;
        
        // Update displays
        document.getElementById(gameType + 'Score').textContent = scores[gameType];
        updateStarsDisplay();
        saveStars();
        
        // Show celebration
        setTimeout(() => {
            showCelebration();
        }, 1000);
        
    } else {
        // Wrong answer
        clickedButton.classList.add('wrong');
        optionButtons[correctAnswer].classList.add('correct');
        
        feedback.textContent = '❌ Coba lagi ya!';
        feedback.className = 'feedback wrong';
        
        // Try again after delay
        setTimeout(() => {
            generateQuestion(gameType);
        }, 2000);
    }
}

// Celebration Modal
function showCelebration() {
    const modal = document.getElementById('celebrationModal');
    modal.classList.add('show');
}

function hideCelebration() {
    const modal = document.getElementById('celebrationModal');
    modal.classList.remove('show');
}

function nextQuestion() {
    hideCelebration();
    generateQuestion(currentGame);
}

// Keyboard Support
document.addEventListener('keydown', function(e) {
    if (currentGame && !document.getElementById('celebrationModal').classList.contains('show')) {
        // Number keys 1-4
        if (e.key >= '1' && e.key <= '4') {
            const index = parseInt(e.key) - 1;
            checkAnswer(currentGame, index);
        }
    }
    
    // Enter to continue
    if (e.key === 'Enter' && document.getElementById('celebrationModal').classList.contains('show')) {
        nextQuestion();
    }
    
    // Escape to go home
    if (e.key === 'Escape' && currentGame) {
        backToHome();
    }
});