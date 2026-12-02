const form = document.querySelector('form');
const billInput = document.getElementById('bill-input');
const tipRadio = document.querySelectorAll('input[type="radio"]');
const customTip = document.getElementById('custom');
const numOfPeople = document.getElementById('people');
const tipAmount = document.getElementById('tip-amount');
const totalCost = document.getElementById('total-cost');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (billInput.value) {
    getResults();
  }
});

form.addEventListener('input', () => {
  const resetBtn = document.getElementById('reset');

  if (billInput.value || tipRadio.checked || customTip.value || numOfPeople.value) {
    resetBtn.style.opacity = '1';
    resetBtn.style.cursor = 'pointer';
    resetBtn.disabled = false;
  } else {
    resetBtn.style.opacity = '0.2';
    resetBtn.style.cursor = 'auto';
  }
});

customTip.addEventListener('input', () => {
  if (customTip.value) {
    tipRadio.forEach((radio) => {
      radio.checked = false;
    });
  }
});

tipRadio.forEach((radio) => {
  radio.addEventListener('click', () => {
    if (radio.checked) {
      customTip.value = '';
    }
  });
});

function getResults() {
  const errorText = document.querySelector('.error');

  if (!numOfPeople.value) {
    errorText.classList.remove('hidden');
    numOfPeople.classList.add('orange-border');
  } else {
    errorText.classList.add('hidden');
    numOfPeople.classList.remove('orange-border');
    getRadio();

    if (customTip.value) {
      getCustom();
    }
  }
}
function getRadio() {
  const billAmount = parseFloat(billInput.value);
  const peopleAmount = parseInt(numOfPeople.value);

  for (let i = 0; i < tipRadio.length; i++) {
    if (tipRadio[i].checked) {
      const tip = tipRadio[i].value;
      const tipPercent = tip;

      const tipAmountResults = (billAmount * tipPercent) / peopleAmount;

      const totalCostTip = billAmount * tipPercent;
      const totalCostResults = (billAmount + totalCostTip) / peopleAmount;

      tipAmount.textContent = `$${tipAmountResults.toFixed(2)}`;

      totalCost.textContent = `$${totalCostResults.toFixed(2)}`;
    }
  }
}

function getCustom() {
  const billAmount = parseFloat(billInput.value);
  const peopleAmount = parseInt(numOfPeople.value);

  const customTipVal = customTip.value;
  const customFinal = (customTipVal / 100).toFixed(2);

  const tipAmountResults = (billAmount * customFinal) / peopleAmount;

  const totalCostTip = billAmount * customFinal;
  const totalCostResults = (billAmount + totalCostTip) / peopleAmount;

  tipAmount.textContent = `$${tipAmountResults.toFixed(2)}`;

  totalCost.textContent = `$${totalCostResults.toFixed(2)}`;
}
