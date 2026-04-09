const API_URL = "https://api.allorigins.win/raw?url=https://www.freetestapi.com/api/v1/currencies";
let currenciesData = [];


document.addEventListener('DOMContentLoaded', () => {
    fetchCurrencies();
    setupEventListeners();
});

async function fetchCurrencies() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Network response was not ok");
        currenciesData = await response.json();
        populateDropdowns(currenciesData);
        showNotification("Currency rates updated!", "success");
    } catch (error) {
        showNotification("Failed to load currency data.", "error");
        console.error("Fetch error:", error);
    }
}

function populateDropdowns(data) {
    const fromSelect = document.getElementById('from-currency');
    const toSelect = document.getElementById('to-currency');
    
    const options = data.map(curr => 
        `<option value="${curr.code}">${curr.code} - ${curr.name}</option>`
    ).join('');

    fromSelect.innerHTML = options;
    toSelect.innerHTML = options;
    
    
    fromSelect.value = "USD";
    toSelect.value = "EUR";
}
function setupEventListeners() {
    
    document.querySelectorAll('.tab-btn[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(btn.dataset.tab).classList.add('active');
        });
    });


    document.getElementById('theme-toggle').addEventListener('click', () => {
        const body = document.documentElement;
        const icon = document.querySelector('#theme-toggle i');
        if (body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            icon.className = 'fas fa-moon';
        } else {
            body.setAttribute('data-theme', 'dark');
            icon.className = 'fas fa-sun';
        }
    });


    document.getElementById('convert-btn').addEventListener('click', performConversion);
}

function performConversion() {
    const amount = parseFloat(document.getElementById('amount-input').value);
    const fromCode = document.getElementById('from-currency').value;
    const toCode = document.getElementById('to-currency').value;
    const resultBox = document.getElementById('conv-result');

    if (isNaN(amount) || amount <= 0) {
        showNotification("Please enter a valid amount", "error");
        return;
    }

    const fromCurr = currenciesData.find(c => c.code === fromCode);
    const toCurr = currenciesData.find(c => c.code === toCode);

    if (fromCurr && toCurr) {
        
        const result = amount * (toCurr.exchange_rate / fromCurr.exchange_rate);
        resultBox.innerHTML = `${amount} ${fromCurr.symbol} = ${result.toFixed(2)} ${toCurr.symbol}`;
        resultBox.classList.remove('hidden');
    }
}


const calcDisplay = document.getElementById('calc-display');

function appendToCalc(value) {
    calcDisplay.value += value;
}

function clearCalc() {
    calcDisplay.value = "";
}

function backspace() {
    calcDisplay.value = calcDisplay.value.slice(0, -1);
}

function calculateResult() {
    try {
        if (calcDisplay.value === "") return;
        
        const result = eval(calcDisplay.value);
        calcDisplay.value = Number.isInteger(result) ? result : result.toFixed(4);
    } catch (err) {
        showNotification("Invalid math expression", "error");
        calcDisplay.value = "";
    }
}


function showNotification(message, type) {
    const notif = document.getElementById('notification');
    notif.textContent = message;
    notif.className = `notification ${type}`;
    notif.classList.remove('hidden');

    setTimeout(() => {
        notif.classList.add('hidden');
    }, 3000);
}