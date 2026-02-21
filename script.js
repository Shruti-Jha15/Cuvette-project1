// ===============================
// ROCK PAPER SCISSORS GAME
// JavaScript Major Module Test
// ===============================

// Game constants
const CHOICES = ['rock', 'paper', 'scissors'];

// DOM Elements
const selectionSection = document.getElementById('selection-section');
const resultSection = document.getElementById('result-section');
const victorySection = document.getElementById('victory-section');

const computerScoreEl = document.getElementById('computer-score');
const yourScoreEl = document.getElementById('your-score');

const userPickedEl = document.getElementById('user-picked');
const pcPickedEl = document.getElementById('pc-picked');
const resultTitleEl = document.getElementById('result-title');
const resultSubtitleEl = document.getElementById('result-subtitle');

const btnPlayAgain = document.getElementById('btn-play-again');
const btnPlayVictory = document.getElementById('btn-play-victory');
const btnNext = document.getElementById('btn-next');

const rulesModal = document.getElementById('rules-modal');
const btnRulesMain = document.getElementById('btn-rules-main');
const btnRulesResult = document.getElementById('btn-rules-result');
const btnRulesVictory = document.getElementById('btn-rules-victory');
const btnClose = document.getElementById('btn-close');

const choiceBtns = document.querySelectorAll('.choice-btn');

// Game state
let computerScore = 0;
let yourScore = 0;

// ===============================
// LOCAL STORAGE FUNCTIONS
// ===============================

/**
 * Load scores from localStorage on page load
 */
function loadScores() {
    const savedComputerScore = localStorage.getItem('computerScore');
    const savedYourScore = localStorage.getItem('yourScore');
    
    if (savedComputerScore !== null) {
        computerScore = parseInt(savedComputerScore);
    }
    if (savedYourScore !== null) {
        yourScore = parseInt(savedYourScore);
    }
    
    updateScoreDisplay();
}

/**
 * Save current scores to localStorage
 */
function saveScores() {
    localStorage.setItem('computerScore', computerScore);
    localStorage.setItem('yourScore', yourScore);
}

/**
 * Update the score display on screen
 */
function updateScoreDisplay() {
    computerScoreEl.textContent = computerScore;
    yourScoreEl.textContent = yourScore;
}

// ===============================
// GAME LOGIC
// ===============================

/**
 * Get random choice for computer
 * @returns {string} - 'rock', 'paper', or 'scissors'
 */
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * CHOICES.length);
    return CHOICES[randomIndex];
}

/**
 * Determine the winner of the round
 * @param {string} userChoice - User's choice
 * @param {string} pcChoice - Computer's choice
 * @returns {string} - 'user', 'computer', or 'tie'
 */
function determineWinner(userChoice, pcChoice) {
    if (userChoice === pcChoice) {
        return 'tie';
    }
    
    // Win conditions
    const winConditions = {
        rock: 'scissors',
        paper: 'rock',
        scissors: 'paper'
    };
    
    if (winConditions[userChoice] === pcChoice) {
        return 'user';
    } else {
        return 'computer';
    }
}

/**
 * Create the display element for a choice
 * @param {string} choice - 'rock', 'paper', or 'scissors'
 * @returns {HTMLElement} - The choice display element
 */
function createChoiceDisplay(choice) {
    const container = document.createElement('div');
    
    let circleClass = '';
    let icon = '';
    
    if (choice === 'rock') {
        circleClass = 'blue-circle';
        icon = '✊';
    } else if (choice === 'paper') {
        circleClass = 'orange-circle';
        icon = '✋';
    } else {
        circleClass = 'purple-circle';
        icon = '✌️';
    }
    
    container.className = `choice-circle ${circleClass}`;
    container.innerHTML = `
        <div class="white-inner">
            <div class="hand-icon">${icon}</div>
        </div>
    `;
    
    return container;
}

/**
 * Play a round of the game
 * @param {string} userChoice - The user's selected choice
 */
function playRound(userChoice) {
    // Get computer's choice (simultaneous turn as per requirement)
    const pcChoice = getComputerChoice();
    
    // Determine winner
    const winner = determineWinner(userChoice, pcChoice);
    
    // Update scores
    if (winner === 'user') {
        yourScore++;
    } else if (winner === 'computer') {
        computerScore++;
    }
    
    // Save scores to localStorage
    saveScores();
    updateScoreDisplay();
    
    // Show result screen
    showResultScreen(userChoice, pcChoice, winner);
}

/**
 * Display the result screen with both choices and outcome
 * @param {string} userChoice - User's choice
 * @param {string} pcChoice - Computer's choice
 * @param {string} winner - 'user', 'computer', or 'tie'
 */
function showResultScreen(userChoice, pcChoice, winner) {
    // Hide selection section
    selectionSection.classList.add('hidden');
    
    // Clear previous picks
    userPickedEl.innerHTML = '';
    pcPickedEl.innerHTML = '';
    userPickedEl.classList.remove('winner');
    pcPickedEl.classList.remove('winner');
    
    // Create and display choices
    const userDisplay = createChoiceDisplay(userChoice);
    const pcDisplay = createChoiceDisplay(pcChoice);
    
    userPickedEl.appendChild(userDisplay);
    pcPickedEl.appendChild(pcDisplay);
    
    // Display result message and winner effect
    if (winner === 'user') {
        resultTitleEl.textContent = 'YOU WIN';
        resultSubtitleEl.textContent = 'AGAINST PC';
        userPickedEl.classList.add('winner'); // Add green rings
        btnNext.style.display = 'inline-block'; // Show NEXT button
    } else if (winner === 'computer') {
        resultTitleEl.textContent = 'YOU LOST';
        resultSubtitleEl.textContent = 'AGAINST PC';
        pcPickedEl.classList.add('winner'); // Add green rings
        btnNext.style.display = 'none'; // Hide NEXT button
    } else {
        resultTitleEl.textContent = 'TIE UP';
        resultSubtitleEl.textContent = '';
        // No winner rings for tie
        btnNext.style.display = 'none'; // Hide NEXT button
    }
    
    // Show result section
    resultSection.classList.remove('hidden');
    
    // Hide main rules button
    btnRulesMain.style.display = 'none';
}

/**
 * Show the victory celebration screen
 */
function showVictoryScreen() {
    resultSection.classList.add('hidden');
    victorySection.classList.remove('hidden');
}

/**
 * Return to selection screen
 * Note: Scores are NOT reset (as per requirements)
 */
function backToSelection() {
    resultSection.classList.add('hidden');
    victorySection.classList.add('hidden');
    selectionSection.classList.remove('hidden');
    btnRulesMain.style.display = 'block';
}

// ===============================
// RULES MODAL
// ===============================

/**
 * Open the rules modal
 */
function openRulesModal() {
    rulesModal.classList.remove('hidden');
}

/**
 * Close the rules modal
 */
function closeRulesModal() {
    rulesModal.classList.add('hidden');
}

// ===============================
// EVENT LISTENERS
// ===============================

// User choice selection
choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const choice = btn.getAttribute('data-choice');
        playRound(choice);
    });
});

// Play Again buttons
btnPlayAgain.addEventListener('click', backToSelection);
btnPlayVictory.addEventListener('click', backToSelection);

// Next button (go to victory screen)
btnNext.addEventListener('click', showVictoryScreen);

// Rules buttons
btnRulesMain.addEventListener('click', openRulesModal);
btnRulesResult.addEventListener('click', openRulesModal);
btnRulesVictory.addEventListener('click', openRulesModal);

// Close rules modal
btnClose.addEventListener('click', closeRulesModal);

// Close modal when clicking outside
rulesModal.addEventListener('click', (e) => {
    if (e.target === rulesModal) {
        closeRulesModal();
    }
});

// ===============================
// INITIALIZATION
// ===============================

/**
 * Initialize the game on page load
 */
function init() {
    // Load saved scores from localStorage
    loadScores();
    
    // Ensure we start on selection screen
    selectionSection.classList.remove('hidden');
    resultSection.classList.add('hidden');
    victorySection.classList.add('hidden');
    btnRulesMain.style.display = 'block';
    
    console.log('Game initialized!');
    console.log('Computer Score:', computerScore);
    console.log('Your Score:', yourScore);
}

// Start game when DOM is ready
document.addEventListener('DOMContentLoaded', init);
