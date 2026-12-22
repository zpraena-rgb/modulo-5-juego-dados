
/*const MAX_SCORE: number = 50;
let score: number = 0;
let gameOver: boolean = false;
let keepPlaying: boolean = true;
let playAgain: boolean = true;

// Tiramos el dado, generando un número aleatorio entre 1 y 6
function rollDice(): number {
    return Math.floor(Math.random() * 6) + 1;
}

// Sumamos los puntos obtenidos
function addPoints(points: number): void {
    score += points;
}

// Comprobamos si hemos ganado
function isWinner(points: number): boolean {
    return points >= MAX_SCORE;
}

//funcion nueva partida
function resetGame(): void {
    score = 0;
    gameOver = false;
    keepPlaying = true;
}

// Reinicia score y empiezan las partidas de nuevo mientras el jugador quiera continuar 
while (playAgain === true) {

    // Ejecutamos un lanzamiento si la partida sigue activa
    while (gameOver === false && keepPlaying === true) {
        const diceValue = rollDice();

        console.log("Has sacado un " + diceValue);

        if (diceValue === 6) {
            gameOver = true;
            console.log("Game Over! Has sacado un 6.");
        } else {
            addPoints(diceValue);

            console.log("Tu puntuación es: " + score + ".");

            if (isWinner(score)) {
                gameOver = true;
                console.log("¡Enhorabuena, has ganado!");
            } else {
                //console.log("Prueba de nuevo");
                keepPlaying = confirm("¿Quieres seguir jugando?");
            }
        }
    }
    console.log("Tu puntuación final es: " + score);
    if (keepPlaying === false && gameOver === false) {
        console.log("Has decidido plantarte.");
    }
    console.log("La partida ha terminado");

    playAgain = confirm("¿Quieres jugar otra partida?");
    if (playAgain) {
        resetGame();
    }
}

console.log("Gracias por jugar");*/