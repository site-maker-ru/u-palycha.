const checkboxes = document.querySelectorAll('.srv');
const radios = document.querySelectorAll('input[name="car"]');
const totalEl = document.getElementById('totalPrice');

function calculate() {
    let baseSum = 0;
    checkboxes.forEach(item => {
        if (item.checked) {
            baseSum += Number(item.dataset.price);
        }
    });

    let multiplier = 1;
    radios.forEach(radio => {
        if (radio.checked) {
            multiplier = Number(radio.value);
        }
    });

    const finalSum = Math.round(baseSum * multiplier);
    totalEl.textContent = finalSum.toLocaleString('ru-RU');
}

checkboxes.forEach(item => item.addEventListener('change', calculate));
radios.forEach(radio => radio.addEventListener('change', calculate));
