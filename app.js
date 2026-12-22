const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("visible");
    menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("visible", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

sidebarOverlay.addEventListener("click", closeSidebar);

document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
        closeSidebar();
    });
});

document.querySelectorAll("[data-message]").forEach((button) => {
    button.addEventListener("click", () => {
        showToast(`Opening a conversation with ${button.dataset.message}`);
        document.getElementById("messages").scrollIntoView({ behavior: "smooth" });
    });
});

document.getElementById("createRoom").addEventListener("click", () => {
    const room = document.getElementById("roomPlaceholder");
    room.classList.add("active");
    room.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <h3>Your room is ready!</h3>
        <p>Room code: PLAY-${Math.floor(1000 + Math.random() * 9000)}</p>
    `;
    showToast("Game room created");
});

document.getElementById("findFriends").addEventListener("click", () => {
    showToast("Friend discovery is coming soon");
});

document.getElementById("notificationButton").addEventListener("click", () => {
    showToast("You’re all caught up!");
});

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("together-play-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.checked = true;
}

themeToggle.addEventListener("change", () => {
    const isDark = themeToggle.checked;
    document.body.classList.toggle("dark", isDark);
    localStorage.setItem("together-play-theme", isDark ? "dark" : "light");
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeSidebar();
});

const authScreen = document.getElementById("authScreen");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authMessage = document.getElementById("authMessage");

function showAuthForm(formToShow) {
    const showLogin = formToShow === "login";
    loginForm.hidden = !showLogin;
    registerForm.hidden = showLogin;
    authMessage.textContent = "";
}

document.getElementById("showRegister").addEventListener("click", () => showAuthForm("register"));
document.getElementById("showLogin").addEventListener("click", () => showAuthForm("login"));

document.getElementById("loginAccountForm").addEventListener("submit", (event) => {
    event.preventDefault();
    authScreen.classList.add("authenticated");
    showToast("Welcome back!");
});

document.getElementById("createAccountForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const password = document.getElementById("registerPassword").value;
    const confirmation = document.getElementById("confirmPassword").value;

    if (password !== confirmation) {
        authMessage.textContent = "Passwords do not match.";
        return;
    }

    const username = document.getElementById("registerUsername").value.trim();
    document.querySelector(".profile-info h4").textContent = username;
    document.querySelector(".welcome-text h2").textContent = `Welcome back, ${username}!`;
    authScreen.classList.add("authenticated");
    showToast("Your account has been created!");
});

const gameModal = document.getElementById("gameModal");
const gameModalTitle = document.getElementById("gameModalTitle");
const gameModeLabel = document.getElementById("gameModeLabel");
const gameModePicker = document.getElementById("gameModePicker");
const gameStatus = document.getElementById("gameStatus");
const gamePlayArea = document.getElementById("gamePlayArea");
const gameRestart = document.getElementById("gameRestart");
let activeGame = null;
let activeMode = null;
let gameState = {};

const gameDefinitions = {
    "tic-tac-toe": {
        title: "Tic Tac Toe",
        modes: [["computer", "VS Computer"], ["local", "2 Players"]],
        defaultMode: "computer"
    },
    "rock-paper-scissors": {
        title: "Rock Paper Scissors",
        modes: [["computer", "VS Computer"], ["local", "2 Players"]],
        defaultMode: "computer"
    },
    "anime-quiz": {
        title: "Anime Quiz",
        modes: [["mixed", "Mixed"], ["easy", "Easy"], ["medium", "Medium"], ["hard", "Hard"]],
        defaultMode: "mixed"
    },
    "memory-match": {
        title: "Memory Match",
        modes: [["single", "Single Player"]],
        defaultMode: "single"
    }
};

function openGame(type) {
    const definition = gameDefinitions[type];
    if (!definition) return;

    activeGame = type;
    activeMode = definition.defaultMode;
    gameModalTitle.textContent = definition.title;
    gameModeLabel.textContent = definition.modes.length > 1 ? "CHOOSE YOUR MODE" : "SINGLE PLAYER";
    gameModePicker.innerHTML = definition.modes.map(([mode, label]) =>
        `<button type="button" data-mode="${mode}" class="${mode === activeMode ? "active" : ""}">${label}</button>`
    ).join("");
    gameModePicker.hidden = definition.modes.length === 1;
    gameModal.hidden = false;
    document.body.style.overflow = "hidden";
    startGame();
}

function closeGame() {
    gameModal.hidden = true;
    document.body.style.overflow = "";
    activeGame = null;
    gameState = {};
}

function startGame() {
    gameState = {};
    gameStatus.textContent = "";
    gamePlayArea.innerHTML = "";

    if (activeGame === "tic-tac-toe") startTicTacToe();
    if (activeGame === "rock-paper-scissors") startRockPaperScissors();
    if (activeGame === "anime-quiz") startAnimeQuiz();
    if (activeGame === "memory-match") startMemoryMatch();
}

function updateStats(won = false) {
    const games = Number(localStorage.getItem("together-play-games") || 0) + 1;
    const victories = Number(localStorage.getItem("together-play-victories") || 0) + (won ? 1 : 0);
    localStorage.setItem("together-play-games", games);
    localStorage.setItem("together-play-victories", victories);
    document.getElementById("gamesPlayed").textContent = games;
    document.getElementById("victories").textContent = victories;
    document.getElementById("profileGames").textContent = games;
    document.getElementById("profileWins").textContent = victories;
}

function startTicTacToe() {
    gameState = { board: Array(9).fill(""), turn: "X", finished: false, counted: false };
    gameStatus.textContent = activeMode === "computer" ? "Your turn — you are X" : "Player X starts";
    gamePlayArea.innerHTML = `<div class="ttt-board">${Array.from({ length: 9 }, (_, i) =>
        `<button class="ttt-cell" type="button" data-cell="${i}" aria-label="Cell ${i + 1}"></button>`
    ).join("")}</div>`;

    gamePlayArea.querySelectorAll(".ttt-cell").forEach((cell) => {
        cell.addEventListener("click", () => playTicTacToeCell(cell));
    });
}

function playTicTacToeCell(cell) {
    const index = Number(cell.dataset.cell);
    if (gameState.finished || gameState.board[index]) return;
    gameState.board[index] = gameState.turn;
    cell.textContent = gameState.turn;
    cell.disabled = true;

    const result = getTicTacToeResult(gameState.board);
    if (result) return finishTicTacToe(result);

    if (activeMode === "computer") {
        gameState.turn = "O";
        gameStatus.textContent = "Computer is thinking...";
        gamePlayArea.querySelectorAll(".ttt-cell").forEach((item) => item.disabled = true);
        setTimeout(computerTicTacToeMove, 430);
    } else {
        gameState.turn = gameState.turn === "X" ? "O" : "X";
        gameStatus.textContent = `Player ${gameState.turn}'s turn`;
    }
}

function computerTicTacToeMove() {
    const empty = gameState.board.map((value, index) => value ? null : index).filter((value) => value !== null);
    const winningMove = findTicTacToeMove("O");
    const blockingMove = findTicTacToeMove("X");
    const preferred = [4, 0, 2, 6, 8, 1, 3, 5, 7];
    const move = winningMove ?? blockingMove ?? preferred.find((index) => empty.includes(index)) ?? empty[0];

    if (move === undefined) return;
    gameState.board[move] = "O";
    const cell = gamePlayArea.querySelector(`[data-cell="${move}"]`);
    cell.textContent = "O";
    cell.disabled = true;
    const result = getTicTacToeResult(gameState.board);
    if (result) return finishTicTacToe(result);

    gameState.turn = "X";
    gameStatus.textContent = "Your turn — you are X";
    gamePlayArea.querySelectorAll(".ttt-cell").forEach((item, index) => {
        item.disabled = Boolean(gameState.board[index]);
    });
}

function findTicTacToeMove(mark) {
    for (let i = 0; i < 9; i++) {
        if (gameState.board[i]) continue;
        const test = [...gameState.board];
        test[i] = mark;
        if (getTicTacToeResult(test) === mark) return i;
    }
    return null;
}

function getTicTacToeResult(board) {
    const lines = [
        [0,1,2], [3,4,5], [6,7,8], [0,3,6],
        [1,4,7], [2,5,8], [0,4,8], [2,4,6]
    ];
    for (const [a,b,c] of lines) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
    }
    return board.every(Boolean) ? "draw" : null;
}

function finishTicTacToe(result) {
    gameState.finished = true;
    gamePlayArea.querySelectorAll(".ttt-cell").forEach((item) => item.disabled = true);
    const won = result === (activeMode === "computer" ? "X" : gameState.turn);
    gameStatus.textContent = result === "draw"
        ? "It’s a draw!"
        : activeMode === "computer"
            ? (result === "X" ? "You won!" : "The computer won.")
            : `Player ${result} won!`;
    updateStats(won);
}

function startRockPaperScissors() {
    gameState = { player1: null, player2: null, phase: "player1", counted: false };
    renderRpsChoices();
}

function renderRpsChoices() {
    const choices = [
        ["rock", "✊"], ["paper", "✋"], ["scissors", "✌️"]
    ];
    const prompt = activeMode === "computer"
        ? "Choose your move"
        : gameState.phase === "player1" ? "Player 1 — choose your move" : "Player 2 — choose your move";
    gameStatus.textContent = prompt;
    gamePlayArea.innerHTML = `<div class="rps-choices">${choices.map(([choice, icon]) =>
        `<button class="rps-choice" type="button" data-rps="${choice}" aria-label="${choice}">${icon}</button>`
    ).join("")}</div>`;
    gamePlayArea.querySelectorAll(".rps-choice").forEach((button) => {
        button.addEventListener("click", () => playRockPaperScissors(button.dataset.rps));
    });
}

function playRockPaperScissors(choice) {
    if (activeMode === "computer") {
        const choices = ["rock", "paper", "scissors"];
        const computer = choices[Math.floor(Math.random() * choices.length)];
        const result = rpsWinner(choice, computer);
        gameStatus.textContent = `You chose ${choice}; computer chose ${computer}. ${result}`;
        updateStats(result === "You win!");
        return;
    }

    if (gameState.phase === "player1") {
        gameState.player1 = choice;
        gameState.phase = "player2";
        gameStatus.textContent = "Move hidden — pass the device to Player 2";
        gamePlayArea.innerHTML = `<button class="game-restart" type="button" id="readyPlayer2">Player 2 is ready</button>`;
        document.getElementById("readyPlayer2").addEventListener("click", renderRpsChoices);
    } else {
        gameState.player2 = choice;
        const result = rpsWinner(gameState.player1, gameState.player2);
        gameStatus.textContent = `Player 1: ${gameState.player1} — Player 2: ${gameState.player2}. ${result}`;
        updateStats(result === "Player 1 wins!" || result === "Player 2 wins!");
    }
}

function rpsWinner(first, second) {
    if (first === second) return "It’s a draw!";
    const wins = {
        rock: "scissors",
        paper: "rock",
        scissors: "paper"
    };
    if (wins[first] === second) return activeMode === "computer" ? "You win!" : "Player 1 wins!";
    return activeMode === "computer" ? "Computer wins!" : "Player 2 wins!";
}

const quizQuestions = window.togetherPlayQuizQuestions || [];
const characterImages = window.togetherPlayCharacterImages || {};

function shuffle(items) {
    return [...items].sort(() => Math.random() - 0.5);
}

function startAnimeQuiz() {
    const pool = activeMode === "mixed"
        ? quizQuestions
        : quizQuestions.filter((item) => item.difficulty === activeMode);
    const roundSize = Math.min(10, pool.length);
    gameState = {
        index: 0,
        score: 0,
        answered: false,
        questions: shuffle(pool).slice(0, roundSize)
    };
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const item = gameState.questions[gameState.index];
    const characterImage = characterImages[item.character];
    gameStatus.textContent = `Score: ${gameState.score}`;
    gamePlayArea.innerHTML = `
        <div class="quiz-character">
            <i class="fa-solid fa-user-ninja"></i>
            ${characterImage ? `<img src="${characterImage}" alt="${item.category} character" loading="lazy" onerror="this.remove()">` : ""}
        </div>
        <p class="quiz-progress">Question ${gameState.index + 1} of ${gameState.questions.length} · ${item.category} · ${item.difficulty}</p>
        <h3 class="quiz-question">${item.question}</h3>
        <div class="quiz-answers">${item.answers.map((answer, index) =>
            `<button class="quiz-answer" type="button" data-answer="${index}">${answer}</button>`
        ).join("")}</div>`;
    gamePlayArea.querySelectorAll(".quiz-answer").forEach((button) => {
        button.addEventListener("click", () => answerQuiz(button));
    });
}

function answerQuiz(button) {
    if (gameState.answered) return;
    gameState.answered = true;
    const selected = Number(button.dataset.answer);
    const correct = gameState.questions[gameState.index].correct;
    gamePlayArea.querySelectorAll(".quiz-answer").forEach((answer) => {
        answer.disabled = true;
        if (Number(answer.dataset.answer) === correct) answer.classList.add("correct");
    });
    if (selected !== correct) button.classList.add("incorrect");
    else gameState.score++;

    setTimeout(() => {
        gameState.index++;
        gameState.answered = false;
        if (gameState.index < gameState.questions.length) renderQuizQuestion();
        else {
            const won = gameState.score >= Math.ceil(gameState.questions.length * 0.6);
            gameStatus.textContent = `Quiz complete — ${gameState.score}/${gameState.questions.length} correct`;
            gamePlayArea.innerHTML = `<div class="room-placeholder active"><i class="fa-solid fa-trophy"></i><h3>${won ? "Great work!" : "Keep training!"}</h3><p>Your final score is ${gameState.score}/${gameState.questions.length}.</p></div>`;
            updateStats(won);
        }
    }, 850);
}

function startMemoryMatch() {
    const symbols = ["⚔️", "🎮", "👾", "🏆", "🔥", "⭐", "🎯", "💎"];
    const cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    gameState = { cards, flipped: [], matched: [], moves: 0, locked: false };
    gameStatus.textContent = "Find all 8 pairs";
    gamePlayArea.innerHTML = `<div class="memory-board">${cards.map((symbol, index) =>
        `<button class="memory-card" type="button" data-memory="${index}" aria-label="Hidden card">${symbol}</button>`
    ).join("")}</div>`;
    gamePlayArea.querySelectorAll(".memory-card").forEach((card) => {
        card.addEventListener("click", () => flipMemoryCard(card));
    });
}

function flipMemoryCard(card) {
    const index = Number(card.dataset.memory);
    if (gameState.locked || gameState.flipped.includes(index) || gameState.matched.includes(index)) return;
    card.classList.add("flipped");
    gameState.flipped.push(index);

    if (gameState.flipped.length < 2) return;
    gameState.moves++;
    gameState.locked = true;
    const [first, second] = gameState.flipped;
    const firstCard = gamePlayArea.querySelector(`[data-memory="${first}"]`);
    const secondCard = gamePlayArea.querySelector(`[data-memory="${second}"]`);

    if (gameState.cards[first] === gameState.cards[second]) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        gameState.matched.push(first, second);
        gameState.flipped = [];
        gameState.locked = false;
        gameStatus.textContent = `${gameState.matched.length / 2} of 8 pairs found`;
        if (gameState.matched.length === gameState.cards.length) {
            gameStatus.textContent = `Complete in ${gameState.moves} moves!`;
            updateStats(true);
        }
    } else {
        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            gameState.flipped = [];
            gameState.locked = false;
        }, 650);
    }
}

document.querySelectorAll(".game-button").forEach((button) => {
    button.addEventListener("click", () => openGame(button.dataset.game));
});

gameModePicker.addEventListener("click", (event) => {
    const button = event.target.closest("[data-mode]");
    if (!button) return;
    activeMode = button.dataset.mode;
    gameModePicker.querySelectorAll("button").forEach((item) => item.classList.toggle("active", item === button));
    startGame();
});

gameRestart.addEventListener("click", startGame);
document.getElementById("gameClose").addEventListener("click", closeGame);
document.getElementById("gameModalBackdrop").addEventListener("click", closeGame);
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !gameModal.hidden) closeGame();
});
