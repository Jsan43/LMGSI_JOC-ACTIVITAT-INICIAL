let numeroSecret;
let intentsMaxims;
let intentsFets;

function guardarIntents() {
    intentsMaxims = Number(document.querySelector('header input').value);

    if (intentsMaxims > 0) {
        intentsFets = 0;
        numeroSecret = Math.floor(Math.random() * 100) + 1;
        document.querySelector('.zona-joc p').textContent =
            "Intents restants: " + intentsMaxims;
        document.querySelector('.zona-missatge').textContent =
            "Comencem la partida!!";
        document.body.style.backgroundColor = "#222";
    } else {
        alert("Els intents han de ser més grans que 0");
    }
}

function jugar() {
    const numeroUsuari = Number(document.querySelector('.guess').value);

    if (numeroUsuari < 1 || numeroUsuari > 100) {
        alert("Introdueix un número entre 1 i 100");
        return;
    }

    intentsFets++;
    const intentsRestants = intentsMaxims - intentsFets;

    document.querySelector('.zona-joc p').textContent =
        "Intents restants: " + intentsRestants;

    if (numeroUsuari === numeroSecret) {
        document.querySelector('.zona-missatge').textContent =
            "Correcte, has endevinat el número";
        document.body.style.backgroundColor = "green";
    } else {
        if (intentsRestants === 0) {
            document.querySelector('.zona-missatge').textContent =
                "Has perdut! El número era " + numeroSecret;
            document.body.style.backgroundColor = "red";
        } else if (numeroUsuari > numeroSecret) {
            document.querySelector('.zona-missatge').textContent =
                "El número secret és més PETIT";
        } else {
            document.querySelector('.zona-missatge').textContent =
                "El número secret és més GRAN";
        }
    }
}

document.querySelector('header .btn').addEventListener('click', guardarIntents);
document.querySelector('.zona-joc .btn').addEventListener('click', jugar);
