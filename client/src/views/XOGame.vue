<script setup>
import { ref, computed, onMounted } from 'vue';

// Game state variables
const board = ref(['', '', '', '', '', '', '', '', '']);
const currentPlayer = ref('X');
const isGameActive = ref(true);
const showMessageBox = ref(false);
const messageText = ref('');

// Winning combinations
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]            // Diagonals
];

/**
 * Computed property for the game status display.
 */
const gameStatus = computed(() => {
    if (!isGameActive.value) {
        return messageText.value; // Display winner/draw message
    }
    return `Player ${currentPlayer.value}'s turn`;
});

/**
 * Closes the message box.
 */
function closeMessageBox() {
    showMessageBox.value = false;
}

/**
 * Checks if the current player has won the game.
 * @returns {boolean} True if the current player has won, false otherwise.
 */
function checkWinner() {
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (board.value[a] && board.value[a] === board.value[b] && board.value[a] === board.value[c]) {
            isGameActive.value = false;
            messageText.value = `Player ${currentPlayer.value} has won! 🎉`;
            showMessageBox.value = true;
            return true;
        }
    }
    return false;
}

/**
 * Checks if the game is a draw.
 * @returns {boolean} True if the game is a draw, false otherwise.
 */
function checkDraw() {
    // Check if all cells are filled and no winner
    if (!board.value.includes('')) {
        isGameActive.value = false;
        messageText.value = `It's a draw! 🤝`;
        showMessageBox.value = true;
        return true;
    }
    return false;
}

/**
 * Handles a click on a game cell.
 * @param {number} index The index of the clicked cell.
 */
function handleCellClick(index) {
    // Check if the cell is already played or the game is not active
    if (board.value[index] !== '' || !isGameActive.value) {
        return;
    }

    // Update the board
    board.value[index] = currentPlayer.value;

    // Check for a win or a draw
    if (checkWinner() || checkDraw()) {
        return;
    }

    // Switch players
    currentPlayer.value = currentPlayer.value === 'X' ? 'O' : 'X';
}

/**
 * Resets the game to its initial state.
 */
function resetGame() {
    board.value = ['', '', '', '', '', '', '', '', ''];
    isGameActive.value = true;
    currentPlayer.value = 'X';
    messageText.value = ''; // Clear previous message
    closeMessageBox();
}

// On component mount, initialize the game status (optional, as computed property handles it)
onMounted(() => {
    // No explicit updateStatus needed here because gameStatus is a computed property
    // and will react to changes in currentPlayer and isGameActive.
});
</script>

<template>
    <div
        class="board-container bg-gray-800 rounded-3xl shadow-xl p-8 flex flex-col items-center space-y-8 max-w-lg w-full">
        <h1 class="text-4xl md:text-5xl font-bold text-center">XO Rumble 🌋</h1>

        <!-- <p id="gameStatus" class="text-2xl font-semibold text-center h-8 transition-opacity duration-300">{{
            gameStatus }}</p> -->

        <div id="gameBoard"
            class="grid grid-cols-3 gap-2 md:gap-4 w-full aspect-square max-w-sm bg-gray-700 p-2 md:p-4 rounded-xl shadow-inner">
            <div v-for="(cell, index) in board" :key="index"
                class="cell flex items-center justify-center text-5xl md:text-6xl font-extrabold bg-gray-600 rounded-lg cursor-pointer transition-all duration-200 transform hover:scale-105 active:scale-95"
                :class="{ 'X': cell === 'X', 'O': cell === 'O' }" @click="handleCellClick(index)">
                {{ cell }}
            </div>
        </div>

        <button id="resetButton" @click="resetGame"
            class="bg-gray-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 hover:bg-gray-500 focus:outline-none focus:ring-4 focus:ring-gray-500 focus:ring-opacity-50">
            Reset Game
        </button>
    </div>

    <div v-if="!isGameActive && showMessageBox" id="messageBox"
        class="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50">
        <div class="bg-gray-800 rounded-xl p-8 shadow-2xl flex flex-col items-center space-y-4">
            <p id="messageText" class="text-3xl font-bold text-white">{{ messageText }}</p>
            <button @click="closeMessageBox"
                class="bg-red-500 text-white font-bold py-2 px-5 rounded-full transition-colors hover:bg-red-600">Close</button>
        </div>
    </div>
</template>

<style scoped>
/* Custom styles for the XO marks */
.cell.X {
    color: #ef4444;
    /* Red color for X */
}

.cell.O {
    color: #3b82f6;
    /* Blue color for O */
}
</style>