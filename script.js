// Döviz kuru API'si - Ücretsiz ve API key gerektirmeyen
const API_URL = 'https://api.exchangerate-api.com/v4/latest/';

// UI elementleri - DOM yüklendikten sonra initialize edilecek
let amountInput;
let fromCurrencySelect;
let toCurrencySelect;
let swapBtn;
let convertBtn;
let resultDiv;
let resultValue;
let exchangeRateDiv;
let loadingDiv;
let errorDiv;

// DOM elementlerini initialize et
function initializeElements() {
    amountInput = document.getElementById('amount');
    fromCurrencySelect = document.getElementById('from-currency');
    toCurrencySelect = document.getElementById('to-currency');
    swapBtn = document.getElementById('swap-currencies');
    convertBtn = document.getElementById('convert-btn'); // May not exist if button was removed
    resultDiv = document.getElementById('result');
    resultValue = document.getElementById('result-value');
    exchangeRateDiv = document.getElementById('exchange-rate');
    loadingDiv = document.getElementById('loading');
    errorDiv = document.getElementById('error');
}

// Debounce fonksiyonu - API çağrılarını optimize etmek için
let debounceTimer;
function debounce(func, delay) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(func, delay);
}

// Sayı formatlama fonksiyonları
function formatNumber(num) {
    if (isNaN(num)) return '';
    // Ondalık kısmı ayır
    const parts = num.toString().split('.');
    // Tam sayı kısmını binlik ayırıcılarla formatla
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return parts.join('.');
}

function parseFormattedNumber(str) {
    // Boşlukları kaldır ve sayıya çevir
    const cleaned = str.replace(/\s/g, '').replace(',', '.');
    return parseFloat(cleaned) || 0;
}

function getNumericValue(input) {
    return parseFormattedNumber(input.value);
}

// Event listener'ları initialize et
function initializeEventListeners() {
    // Para birimi seçimleri değiştiğinde otomatik çevir
    fromCurrencySelect.addEventListener('change', () => {
        const amount = getNumericValue(amountInput);
        if (amount > 0) {
            debounce(convertCurrency, 300);
        } else {
            hideAllResults();
        }
    });

    toCurrencySelect.addEventListener('change', () => {
        const amount = getNumericValue(amountInput);
        if (amount > 0) {
            debounce(convertCurrency, 300);
        } else {
            hideAllResults();
        }
    });

    // Dövizleri değiştir butonu
    swapBtn.addEventListener('click', () => {
        const temp = fromCurrencySelect.value;
        fromCurrencySelect.value = toCurrencySelect.value;
        toCurrencySelect.value = temp;
        const amount = getNumericValue(amountInput);
        if (amount > 0) {
            debounce(convertCurrency, 300);
        } else {
            hideAllResults();
        }
    });

    // Input değiştiğinde formatla ve otomatik çevir
    amountInput.addEventListener('input', (e) => {
        const input = e.target;
        const cursorPos = input.selectionStart;
        const oldValue = input.value;
        
        // Sadece sayı, nokta, virgül ve boşluk kabul et
        let newValue = oldValue.replace(/[^\d.,\s]/g, '');
        
        // Virgülü noktaya çevir
        newValue = newValue.replace(',', '.');
        
        // Birden fazla ondalık nokta varsa sadece ilkini tut
        const dotIndex = newValue.indexOf('.');
        if (dotIndex !== -1) {
            newValue = newValue.substring(0, dotIndex + 1) + newValue.substring(dotIndex + 1).replace(/\./g, '');
        }
        
        // Sayıyı parse et
        const numericValue = parseFormattedNumber(newValue);
        
        // Formatla ve input'a geri yaz
        if (numericValue > 0 || newValue === '' || newValue === '.') {
            const formatted = numericValue > 0 ? formatNumber(numericValue) : newValue;
            input.value = formatted;
            
            // Cursor pozisyonunu koru (formatlamadan sonra)
            const diff = formatted.length - oldValue.length;
            const newCursorPos = Math.max(0, Math.min(cursorPos + diff, formatted.length));
            input.setSelectionRange(newCursorPos, newCursorPos);
            
            // Otomatik çevir
            if (numericValue > 0) {
                debounce(convertCurrency, 500);
            } else {
                hideAllResults();
            }
        } else {
            input.value = oldValue;
        }
    });

    // Çevir butonu için event listener (eğer varsa)
    if (convertBtn) {
        convertBtn.addEventListener('click', convertCurrency);
    }

    // Enter tuşu ile çevir
    amountInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            convertCurrency();
        }
    });
}

// Gizleme fonksiyonları
function hideAllResults() {
    resultDiv.classList.add('hidden');
    loadingDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');
}

function showLoading() {
    hideAllResults();
    loadingDiv.classList.remove('hidden');
}

function showError(message) {
    hideAllResults();
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

function showResult(convertedAmount, rate) {
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;
    
    hideAllResults();
    
    // Formatlanmış sayıları göster
    const formattedAmount = formatNumber(parseFloat(convertedAmount.toFixed(2)));
    const formattedRate = formatNumber(parseFloat(rate.toFixed(4)));
    
    resultValue.textContent = `${formattedAmount} ${toCurrency}`;
    exchangeRateDiv.textContent = `1 ${fromCurrency} = ${formattedRate} ${toCurrency}`;
    resultDiv.classList.remove('hidden');
}

// Ana çeviri fonksiyonu - Tüm döviz çiftleri için çalışır
async function convertCurrency() {
    const amount = getNumericValue(amountInput);
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;
    
    // Validation
    if (isNaN(amount) || amount <= 0) {
        showError('Please enter a valid amount!');
        return;
    }
    
    if (fromCurrency === toCurrency) {
        showError('Please select different currencies!');
        return;
    }
    
    try {
        showLoading();
        
        // USD bazlı kurları al (API her zaman USD'yi base currency olarak kullanır)
        const response = await fetch(`${API_URL}USD`);
        const data = await response.json();
        
        if (!data.rates || !data.rates[fromCurrency] || !data.rates[toCurrency]) {
            throw new Error('Exchange rate not found');
        }
        
        // USD bazlı kurları al
        const fromRateToUSD = data.rates[fromCurrency]; // 1 USD = X FROM_CURRENCY
        const toRateToUSD = data.rates[toCurrency];     // 1 USD = X TO_CURRENCY
        
        // FROM_CURRENCY'den TO_CURRENCY'ye çeviri oranı
        // 1 FROM = (1 / fromRateToUSD) USD = (1 / fromRateToUSD) * toRateToUSD TO
        const conversionRate = toRateToUSD / fromRateToUSD;
        
        const convertedAmount = amount * conversionRate;
        showResult(convertedAmount, conversionRate);
        
    } catch (error) {
        console.error('Conversion error:', error);
        showError('An error occurred while fetching exchange rates. Please try again.');
    }
}

// Focus on amount input when page loads
function focusAmountInput() {
    if (amountInput) {
        // Try immediately
        amountInput.focus();
        
        // Also try after a short delay (for mobile compatibility)
        setTimeout(() => {
            if (amountInput) {
                amountInput.focus();
                // Select text if there's any (for better UX)
                amountInput.select();
            }
        }, 150);
    }
}

// DOM yüklendiğinde tüm initialization'ı yap
function initializeApp() {
    initializeElements();
    initializeEventListeners();
    
    // Focus input after everything is initialized
    setTimeout(() => {
        focusAmountInput();
    }, 200);
}

// DOM ready kontrolü ve initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    // DOM already loaded
    initializeApp();
}

// Backup focus on full page load
window.addEventListener('load', () => {
    setTimeout(() => {
        focusAmountInput();
    }, 300);
});
