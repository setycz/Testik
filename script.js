document.addEventListener('DOMContentLoaded', () => {
    const words = [
        { word: 'b_t', solution: 'ý' },
        { word: 'm_š', solution: 'y' },
        { word: 'p_cha', solution: 'ý' },
        { word: 'ml_n', solution: 'ý' },
        { word: 'v_soký', solution: 'y' },
        { word: 'm_t', solution: 'í' },
        { word: 'b_l', solution: 'i' },
        { word: 'v_těz', solution: 'í' },
        { word: 's_rka', solution: 'i' },
        { word: 'l_ška', solution: 'i' },
        { word: 'z_vat', solution: 'ý' },
        { word: 'p_l', solution: 'y' },
        { word: 's_pat', solution: 'y' },
        { word: 'v_t', solution: 'í' },
        { word: 'm_lý', solution: 'i' },
    ];

    let currentWordIndex = 0;
    let score = 0;

    const wordContainer = document.getElementById('word-container');
    const userInput = document.getElementById('user-input');
    const submitButton = document.getElementById('submit-button');
    const feedback = document.getElementById('feedback');
    const scoreDisplay = document.getElementById('score');

    function loadWord() {
        if (currentWordIndex < words.length) {
            wordContainer.textContent = words[currentWordIndex].word;
            userInput.value = '';
            userInput.focus();
            feedback.textContent = '';
        } else {
            wordContainer.textContent = 'Hra skončila!';
            userInput.style.display = 'none';
            submitButton.style.display = 'none';
            feedback.textContent = `Konečné skóre: ${score} z ${words.length}`;
        }
    }

    function checkAnswer() {
        const userAnswerRaw = userInput.value.toLowerCase();
        const correctAnswer = words[currentWordIndex].solution.toLowerCase();

        if (!userAnswerRaw) {
            feedback.textContent = 'Prosím, zadej odpověď.';
            return;
        }

        // Normalize both user input and correct answer to handle i/í and y/ý
        const normalize = (char) => {
            if (char === 'i' || char === 'í') return 'i';
            if (char === 'y' || char === 'ý') return 'y';
            return char;
        };

        const normalizedUserAnswer = normalize(userAnswerRaw);
        const normalizedCorrectAnswer = normalize(correctAnswer);

        if (normalizedUserAnswer === normalizedCorrectAnswer) {
            score++;
            feedback.textContent = 'Správně!';
            feedback.style.color = 'green';
        } else {
            const correctWord = words[currentWordIndex].word.replace('_', words[currentWordIndex].solution);
            feedback.textContent = `Špatně. Správná odpověď: ${correctWord}`;
            feedback.style.color = 'red';
        }

        scoreDisplay.textContent = `Skóre: ${score}`;
        currentWordIndex++;

        setTimeout(loadWord, 1500);
    }

    submitButton.addEventListener('click', checkAnswer);
    userInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            checkAnswer();
        }
    });

    loadWord();
});