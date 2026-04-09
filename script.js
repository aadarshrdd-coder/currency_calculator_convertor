const API_URL = "https://open.er-api.com/v6/latest/USD";

const converterWrapper = document.getElementById('converter-wrapper');
const calculatorWrapper = document.getElementById('calculator-wrapper');

let currencies = {};
let calcValue = "";

initApp();

function initApp() {
    const header = document.getElementById('app-header');
    header.appendChild(createElement("h1", "Currency Converter & Calculator"));

    initConverter();
    initCalculator();
}


function initConverter() {
    const sectionTitle = createElement("h2", "Currency Converter");

    const from = createSelect("From Currency:");
    const to = createSelect("To Currency:");

    const amountInput = document.createElement('input');
    amountInput.type = "number";
    amountInput.placeholder = "Amount";

    const convertBtn = createElement("button", "Convert");

    const resultPara = document.createElement('p');
    resultPara.style.textAlign = "center";

    function convertCurrency() {
        const amount = parseFloat(amountInput.value);
        const fromRate = currencies[from.select.value];
        const toRate = currencies[to.select.value];

        if (!amount || !fromRate || !toRate) {
            resultPara.textContent = "Enter valid data!";
            return;
        }

        const result = amount * (toRate / fromRate);
        resultPara.textContent = "Converted Amount: " + result.toFixed(2);
    }

    convertBtn.addEventListener("click", convertCurrency);
    from.select.addEventListener("change", convertCurrency);
    to.select.addEventListener("change", convertCurrency);

    converterWrapper.append(
        sectionTitle,
        from.label,
        from.select,
        to.label,
        to.select,
        amountInput,
        convertBtn,
        resultPara
    );

    fetchRates(from.select, to.select).then(() => {
        amountInput.value = 1;
        convertCurrency();
    });
}


async function fetchRates(sel1, sel2) {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        console.log("API Data:", data);


        currencies = data.rates;

        Object.keys(currencies).forEach(code => {
            const opt1 = new Option(code, code);
            const opt2 = new Option(code, code);


            if (code === "USD") opt1.selected = true;
            if (code === "INR") opt2.selected = true;

            sel1.add(opt1);
            sel2.add(opt2);
        });

    } catch (err) {
        console.error("API Error:", err);
    }
}


function createElement(tag, text) {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
}

function createSelect(labelText) {
    const label = createElement("label", labelText);
    const select = document.createElement("select");
    return {
        label,
        select
    };
}


function initCalculator() {
    const sectionTitle = createElement("h2", "Calculator");

    const display = document.createElement('div');
    display.id = "calc-display";
    display.textContent = "0";

    const grid = document.createElement('div');
    grid.className = "calc-grid";

    const keys = ['7', '8', '9', '+', '4', '5', '6', '-', '1', '2', '3', '*', '0', '.', 'C', '/', '='];

    keys.forEach(key => {
        const btn = createElement("button", key);

        if (['+', '-', '*', '/'].includes(key)) btn.className = "btn-operator";
        if (key === 'C') btn.className = "btn-clear";
        if (key === '=') btn.className = "btn-equal";

        btn.addEventListener('click', () => handleCalc(key, display));

        grid.appendChild(btn);
    });

    calculatorWrapper.append(sectionTitle, display, grid);
}

function handleCalc(key, display) {
    if (key === 'C') {
        calcValue = "";
    } else if (key === '=') {
        try {
            calcValue = eval(calcValue).toString();
        } catch {
            calcValue = "Error";
        }
    } else {
        calcValue += key;
    }

    display.textContent = calcValue || "0";
}