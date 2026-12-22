
const MAX_SCORE: number = 50;
let score: number = 0;
let gameOver: boolean = false;

const botonLanzar: HTMLElement | null = document.getElementById("lanzar");
const botonPlantar: HTMLElement | null = document.getElementById("plantar");
const botonNuevaPartida: HTMLElement | null = document.getElementById ("nueva-partida");
const elementoPuntuacion: HTMLElement | null = document.getElementById("puntuacion");
const elementoMensaje: HTMLElement | null = document.getElementById("mensajes");
const elementoImagen: HTMLElement | null = document.getElementById("cara");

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
    if (botonLanzar instanceof HTMLButtonElement && botonPlantar instanceof HTMLButtonElement){
    botonLanzar.disabled = false;
    botonPlantar.disabled = false;
    }
    if (elementoPuntuacion instanceof HTMLParagraphElement && elementoMensaje instanceof HTMLParagraphElement){
    elementoPuntuacion.textContent = "Puntuación: 0";
    elementoMensaje.textContent = "";
    }

}
//funcion mostrar la cara del dado
type CarasDado = 1 | 2 | 3 | 4 | 5 | 6;

function mostrarImagen(diceValue: number): string {
    switch (diceValue) {
        case 1:
            return "/imagenes/cara1.png";
        case 2:
            return "/imagenes/cara2.png";
        case 3:
            return "/imagenes/cara3.png";
        case 4:
            return "/imagenes/cara4.png";
        case 5:
            return "/imagenes/cara5.png";
        default:
            return "/imagenes/cara6.png";
    }
}

if (botonLanzar instanceof HTMLButtonElement && botonPlantar instanceof HTMLButtonElement && elementoImagen instanceof HTMLImageElement) {
    botonLanzar.addEventListener("click", () => {
        if (gameOver === true) {
            return;
        }
        const diceValue = rollDice(); //llamando a la funcion
        const rutaImagen = mostrarImagen(diceValue);//llamando a la funcion
        elementoImagen.src =rutaImagen;    

        console.log(diceValue);

        if (diceValue === 6) {
            gameOver = true;
            botonLanzar.disabled = true;
            botonPlantar.disabled = true;
            if (elementoMensaje instanceof HTMLParagraphElement) {
                elementoMensaje.textContent = "Has sacado un 6. ¡¡Has perdido!!";
            }
        }
        else {
            addPoints(diceValue);
            if (isWinner(score) === true) {
                gameOver = true;
                if (elementoMensaje instanceof HTMLParagraphElement) {
                    elementoMensaje.textContent = "¡¡¡Enhorabuena, has ganado!!!"
                }
                botonLanzar.disabled = true;
                botonPlantar.disabled = true;
            }
            if (elementoPuntuacion instanceof HTMLParagraphElement) {
                elementoPuntuacion.textContent = "Puntuación: " + score;
            }

        }

        
    })
}

if (botonPlantar instanceof HTMLButtonElement && botonLanzar instanceof HTMLButtonElement) {
    botonPlantar.addEventListener("click", () => {
        gameOver = true;
        if (elementoMensaje instanceof HTMLParagraphElement) {
            elementoMensaje.textContent = "¡¡Te has plantado!!";
        }
        botonLanzar.disabled = true;
        botonPlantar.disabled = true;
    });
}

if (botonNuevaPartida instanceof HTMLButtonElement){
    botonNuevaPartida.addEventListener("click", () => {
        resetGame ()
    })
}