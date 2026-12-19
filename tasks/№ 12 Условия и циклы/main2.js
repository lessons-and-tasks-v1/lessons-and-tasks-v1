const defaultDelivery = "Самовывоз";
const defaultDiscount = 10;
const defaultComment = "Без комментариев";


const name = prompt('Ваше имя:')

let delivery;
delivery ??= prompt('Ваш способ доставки:') ?? defaultDelivery;

let discount = Number(prompt('Введите размер скидки') ?? defaultDiscount );
let comment = prompt('Введите коментарий') || defaultComment;
let message = confirm('Хотите ли вы получать уведомления о заказе?');
let advertising = message &&= confirm('Хотите получать рекламные уведомления?')
const messagetext = message ? "да" : "нет";
const advertisingtext = advertising ? "да" : "нет";




alert(`Имя покупателя:${name}
       Способ доставки:${delivery}
       Размер скидки:${discount}
       Комментарий:${comment}
       Уведомление о заказе:${messagetext}
       Рекламные уведомления:${advertisingtext}`)
