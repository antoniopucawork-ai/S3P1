/* ESERCIZIO 1
Scrivi una funzione chiamata "crazySum" che riceve due numeri interi come parametri.
La funzione deve ritornare la somma di quei due valori, ma se il loro valore è lo stesso allora deve ritornare la loro somma moltiplicata per 3.
*/

function crazySum(a, b) {

    if (a === b) {
        return (a + b) * 3
    } else {
        return a + b
    }

}



/* ESERCIZIO 2
Scrivi una funzione chiamata "boundary", che accetta un numero intero come parametro e ritorna true se tale parametro è incluso tra 20 e 100 (incluso) o se è esattamente uguale a 400.
*/

function boundary(numero) {

    if ((numero >= 20 && numero <= 100) || numero === 400) {
        return true
    } else {
        return false
    }

}



/* ESERCIZIO 3
Scrivi una funzione chiamata "reverseString", che accetta una stringa come parametro e la ritorna invertita.
*/

function reverseString(stringa) {

    return stringa.split("").reverse().join("")

}



/* ESERCIZIO 4
Scrivi una funzione chiamata "upperFirst", che accetta una stringa come parametro e la ritorna rendendo maiuscola ogni lettera iniziale di ogni parola.
*/

function upperFirst(frase) {

    let parole = frase.split(" ")

    for (let i = 0; i < parole.length; i++) {

        parole[i] =
            parole[i].charAt(0).toUpperCase() +
            parole[i].slice(1)

    }

    return parole.join(" ")

}



/* ESERCIZIO 5
Scrivi una funzione chiamata "giveMeRandom", che accetta come parametro un numero chiamato n e ritorna un array contenente n numeri random contenuti tra 0 e 10.
*/

function giveMeRandom(n) {

    let numeriRandom = []

    for (let i = 0; i < n; i++) {

        let numero = Math.floor(Math.random() * 11)

        numeriRandom.push(numero)

    }

    return numeriRandom

}



// EXTRA

/* ESERCIZIO 1
Scrivi una funzione chiamata "area" che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/

function area(l1, l2) {

    return l1 * l2

}



/* ESERCIZIO 2
Scrivi una funzione chiamata "crazyDiff" che calcola la differenza assoluta tra un numero fornito e 19.
Se il valore calcolato è più grande di 19, la funzione deve tornare tale risultato moltiplicato per 3.
*/

function crazyDiff(numero) {

    let differenza = Math.abs(numero - 19)

    if (differenza > 19) {
        return differenza * 3
    } else {
        return differenza
    }

}



/* ESERCIZIO 3
Scrivi una funzione chiamata "codify" che accetta una stringa come parametro.
La funzione deve aggiungere la parola "code" all'inizio della stringa fornita.
*/

function codify(stringa) {

    if (stringa.startsWith("code")) {
        return stringa
    } else {
        return "code " + stringa
    }

}



/* ESERCIZIO 4
Scrivi una funzione chiamata "check3and7"
*/

function check3and7(numero) {

    if (numero % 3 === 0 || numero % 7 === 0) {
        return true
    } else {
        return false
    }

}



/* ESERCIZIO 5
Scrivi una funzione chiamata "cutString"
*/

function cutString(stringa) {

    return stringa.slice(1, -1)

}