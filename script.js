// Functia principala - se apeleaza cand dai click pe buton
function converteste() {

    // Luam valoarea scrisa de user si o transformam in numar
    var valoare = parseFloat(document.getElementById("valoare").value);

    // Luam ce optiune a ales userul din dropdown
    var tip = document.getElementById("tipConversie").value;

    // Daca userul nu a scris nimic, afisam un mesaj de eroare
    if (isNaN(valoare)) {
        document.getElementById("rezultat").innerHTML = "Scrie o temperatura!";
        return; // oprim functia aici
    }

    // Variabila in care vom pune rezultatul
    var rezultat;

    // Verificam ce conversie a ales userul si aplicam formula
    if (tip === "cToF") {
        // Celsius in Fahrenheit
        rezultat = (valoare * 9/5) + 32;
        document.getElementById("rezultat").innerHTML = valoare + "°C = " + rezultat.toFixed(2) + "°F";

    } else if (tip === "fToC") {
        // Fahrenheit in Celsius
        rezultat = (valoare - 32) * 5/9;
        document.getElementById("rezultat").innerHTML = valoare + "°F = " + rezultat.toFixed(2) + "°C";

    } else if (tip === "cToK") {
        // Celsius in Kelvin
        rezultat = valoare + 273.15;
        document.getElementById("rezultat").innerHTML = valoare + "°C = " + rezultat.toFixed(2) + "K";

    } else if (tip === "kToC") {
        // Kelvin in Celsius
        rezultat = valoare - 273.15;
        document.getElementById("rezultat").innerHTML = valoare + "K = " + rezultat.toFixed(2) + "°C";
    }
}