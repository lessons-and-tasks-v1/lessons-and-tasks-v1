let saving = Number(prompt('Введите текущую сумму накполений'))
let dreamsave =  Number(prompt('Введите желаемую сумму накоплений'))
let montlysave =  Number(prompt('Введите размер ежемесячного пополнения'))
let lastmonths = 0
while(saving < dreamsave) {
    saving += montlysave;
    lastmonths++
    console.log(`Месяц ${lastmonths}: ${saving}`);
}


alert(
    `Месяцы: ${lastmonths}
    Итоговая сумма накоплений: ${saving}
    Привышение фин. цели: ${saving - dreamsave}`)