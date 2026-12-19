
let startdiapoz = Number(prompt('Введите начальное число диапазона'));
let enddiapoz = Number(prompt('Введите конечное число диапазона'));
let processed = 0;
let even = 0;
let odd = 0;
let sum = 0;
let skipped = 0;
for (let i = startdiapoz; i <= enddiapoz; i++) {
    if (i % 3 === 0) {
        skipped++;
        continue;
    }
    if (i % 2 === 0) {
        even++;
    } else {
        odd++;
    }
    processed++;
    sum += i;
    console.log(`Число ${i} — ${i % 2 === 0 ? 'чётное' : 'нечётное'}`);
}
alert(`Обработано чисел: ${processed}
    чётных: ${even}
    нечётных: ${odd}
    сумма обработанных: ${sum}
    пропущено: ${skipped}`);




