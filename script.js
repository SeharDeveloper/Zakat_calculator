const nisabValues = {
    PKR: 116360,
    USD: 420,
    EUR: 385,
    GBP: 330,
    SAR: 1575,
    AED: 1545
};

const currencySymbols = {
    PKR: 'PKR',
    USD: '$',
    EUR: '€',
    GBP: '£',
    SAR: 'SAR',
    AED: 'AED'
};

// Update Nisab display when currency changes
document.getElementById('currency').addEventListener('change', function() {
    const curr = this.value;
    document.getElementById('nisabAmount').textContent = 
        `${currencySymbols[curr]} ${nisabValues[curr].toLocaleString()}`;
});

// Calculate Zakat
function calculateZakat() {
    const currency = document.getElementById('currency').value;
    const cash = parseFloat(document.getElementById('cash').value) || 0;
    const gold = parseFloat(document.getElementById('gold').value) || 0;
    const silver = parseFloat(document.getElementById('silver').value) || 0;
    const business = parseFloat(document.getElementById('business').value) || 0;
    const investments = parseFloat(document.getElementById('investments').value) || 0;
    const debts = parseFloat(document.getElementById('debts').value) || 0;

    const totalAssets = cash + gold + silver + business + investments;
    const zakatable = totalAssets - debts;
    const nisab = nisabValues[currency];

    const resultContainer = document.getElementById('result');
    const zakatAmountEl = document.getElementById('zakatAmount');
    const resultDetailsEl = document.getElementById('resultDetails');

    if (zakatable >= nisab) {
        const zakat = zakatable * 0.025;
        zakatAmountEl.textContent = `${currencySymbols[currency]} ${zakat.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        resultDetailsEl.innerHTML = `
            Total Zakatable Assets: ${currencySymbols[currency]} ${zakatable.toLocaleString()}<br>
            Zakat Rate: 2.5%<br>
            ✅ You are above Nisab threshold
        `;
        resultContainer.classList.remove('show');
        setTimeout(() => resultContainer.classList.add('show'), 10);
    } else {
        zakatAmountEl.textContent = `${currencySymbols[currency]} 0`;
        resultDetailsEl.innerHTML = `
            Total Zakatable Assets: ${currencySymbols[currency]} ${zakatable.toLocaleString()}<br>
            ℹ️ Your assets are below Nisab threshold<br>
            Zakat is not obligatory at this time
        `;
        resultContainer.classList.remove('show');
        setTimeout(() => resultContainer.classList.add('show'), 10);
    }
}

// Add input animation on focus
const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'translateX(5px)';
    });
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'translateX(0)';
    });
});