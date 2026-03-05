$(document).ready(function() {
    const symbols = ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '😊'];
    let cardsArray = [...symbols, ...symbols];
    let hasFlippedCard = false;
    let lockBoard = false;
    let firstCard, secondCard;
    
    let moves = 0;
    let matches = 0;
    const totalPairs = symbols.length;
    
    let timeElapsed = 0;
    let timerInterval;
    let timerStarted = false;

    initGame();

    function initGame() {
        $('#gameBoard').empty();
        $('#winMessage').hide();
        moves = 0;
        matches = 0;
        timeElapsed = 0;
        timerStarted = false;
        hasFlippedCard = false;
        lockBoard = false;
        firstCard = null;
        secondCard = null;
        
        $('#moves').text(moves);
        $('#timer').text(timeElapsed);
        clearInterval(timerInterval);

        shuffle(cardsArray);
        cardsArray.forEach(symbol => {
            const cardElement = $('<div>')
                .addClass('card')
                .attr('data-symbol', symbol)
                .text(symbol);
            $('#gameBoard').append(cardElement);
        });

        $('.card').on('click', flipCard);
    }

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function flipCard() {
        if (lockBoard) return; 
        if ($(this).hasClass('flipped') || $(this).hasClass('matched')) return; 

        if (!timerStarted) {
            startTimer();
            timerStarted = true;
        }

        $(this).addClass('flipped');

        if (!hasFlippedCard) {
            hasFlippedCard = true;
            firstCard = $(this);
            return;
        }

        secondCard = $(this);
        updateMoves();
        checkForMatch();
    }

    function checkForMatch() {
        let isMatch = firstCard.attr('data-symbol') === secondCard.attr('data-symbol');

        if (isMatch) {
            disableCards();
        } else {
            unflipCards();
        }
    }

    function disableCards() {
        firstCard.addClass('matched');
        secondCard.addClass('matched');
        
        playSound('matchSound');
        matches++;
        
        if (matches === totalPairs) {
            winGame();
        }

        resetBoard();
    }

    function unflipCards() {
        lockBoard = true; 
        playSound('wrongSound');
        
        firstCard.addClass('unflip-flash');
        secondCard.addClass('unflip-flash');

        setTimeout(() => {
            firstCard.removeClass('unflip-flash');
            secondCard.removeClass('unflip-flash');
        }, 300);

        setTimeout(() => {
            firstCard.removeClass('flipped');
            secondCard.removeClass('flipped');
            resetBoard();
        }, 1000); 
    }

    function resetBoard() {
        hasFlippedCard = false;
        lockBoard = false;
        firstCard = null;
        secondCard = null;
    }

    function updateMoves() {
        moves++;
        $('#moves').text(moves);
    }

    function startTimer() {
        timerInterval = setInterval(() => {
            timeElapsed++;
            $('#timer').text(timeElapsed);
        }, 1000);
    }

    function winGame() {
        clearInterval(timerInterval);
        setTimeout(() => {
            $('#winMessage').fadeIn(600);
        }, 800);
    }

    function playSound(soundId) {
        const audio = document.getElementById(soundId);
        if(audio) {
            audio.currentTime = 0; 
            audio.play().catch(e => console.log(e));
        }
    }

    $('#restartBtn').on('click', initGame);
});