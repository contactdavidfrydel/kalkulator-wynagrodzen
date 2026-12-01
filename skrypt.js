document.getElementById('kalkulator-form').addEventListener('submit', function(event) {

    event.preventDefault();
    const kwotaBrutto = parseFloat(document.getElementById('kwota-brutto').value);
    const rodzajUmowy = document.getElementById('umowa').value;

    if (isNaN(kwotaBrutto) || kwotaBrutto <= 0) {
        document.getElementById('wynik').innerText = "Wpisz poprawną kwotę";
        return;
    }

    let kwotaNetto = 0;
    if (rodzajUmowy === 'o_prace') {
        kwotaNetto = kwotaBrutto * 0.72;
    } else if (rodzajUmowy === 'zlecenie') {
        kwotaNetto = kwotaBrutto * 0.75;
    } else if (rodzajUmowy === 'o_dzielo') {
        kwotaNetto = kwotaBrutto * 0.86;
    }

    const czyZdalna = document.getElementById('zdalna').checked;

    if (czyZdalna && kwotaBrutto > 2000) {
        kwotaNetto += 100;
    }

    document.getElementById('wynik').innerText = `Wynik netto to: ${kwotaNetto.toFixed(2)} PLN`;

});

document.getElementById('kalkulator-form').addEventListener('reset', function() {
    document.getElementById('wynik').innerText = "";
});
