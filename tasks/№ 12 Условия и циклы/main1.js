const defaultName = "Гость";
const defaultCity = "Не указан";
const defaultNotifications = 5;

const name = prompt('Введите ваше имя');
const city = prompt('Введи название вашего города');
const notification = prompt('Введите желаемое количество сообщений');

const username = name ?? defaultName;
const usercity = city ?? defaultCity;
const usernotification = Number(notification ?? usernotification);

alert(` Имя: ${username}
Город: ${usercity}
Количество уведомлений: ${usernotification}`)