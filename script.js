var convertButton = document.querySelector('.convert-button');
var currencySelector = document.querySelector('.currency-selector');

function convertValues() {
    var inputCurrencyValue = document.querySelector('.input-currency').value;
    var currencyValueToConvert = document.querySelector('.currency-value-to-convert');
    var currencyValueConverted = document.querySelector('.currency-value');
    
    var dolarToday = 5.16; 
    var euroToday = 5.90;
    var libraToday = 6.82;
    var bitcoinToday = 350000; // Cotação aproximada do Bitcoin em Reais (ajuste conforme a cotação desejada)

    if (currencySelector.value === 'dolar') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(inputCurrencyValue / dolarToday);
    } else if (currencySelector.value === 'euro') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(inputCurrencyValue / euroToday);
    } else if (currencySelector.value === 'libra') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(inputCurrencyValue / libraToday);
    } else if (currencySelector.value === 'bitcoin') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'BTC', minimumFractionDigits: 8 }).format(inputCurrencyValue / bitcoinToday);
    }
    
    currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(inputCurrencyValue);
}

// A função currencyChange precisa estar FORA da convertValues
function currencyChange() {
    var currencyName = document.getElementById('currency-name');
    var currencyImage = document.querySelector('.currency-image');

    if (currencySelector.value === 'dolar') {
        currencyName.innerHTML = 'Dólar Americano';
        currencyImage.src = './assets/dolar.png';
    } else if (currencySelector.value === 'euro') {
        currencyName.innerHTML = 'Euro';
        currencyImage.src = './assets/euro.png';
    } else if (currencySelector.value === 'libra') {
        currencyName.innerHTML = 'Libra';
        currencyImage.src = './assets/libra.png';
    } else if (currencySelector.value === 'bitcoin') {
        currencyName.innerHTML = 'Bitcoin';
        currencyImage.src = './assets/bitcoin.png';
    }
  
      convertValues();
   
}


// Event Listeners
currencySelector.addEventListener('change', currencyChange);
convertButton.addEventListener('click', convertValues);