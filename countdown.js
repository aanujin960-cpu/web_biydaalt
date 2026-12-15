const giveaway = document.querySelector(".giveaway");
const deadline = document.querySelector(".deadline");

const daysElement = document.querySelector(".days");
const hoursElement = document.querySelector(".hours");
const minutesElement = document.querySelector(".minutes");
const secondsElement = document.querySelector(".seconds");


// Current date

const today = new Date();

const year = today.getFullYear();
const month = today.getMonth();
const date = today.getDate();


// Future date: 10 days later

const futureDate = new Date(
    year,
    month,
    date + 10,
    11,
    30,
    0
);


// Display giveaway end date

giveaway.textContent = `Giveaway ends on ${
    futureDate.toLocaleString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric"
    })
}`;


// Convert future date to milliseconds

const futureTime = futureDate.getTime();


// Time units

const oneDay = 24 * 60 * 60 * 1000;
const oneHour = 60 * 60 * 1000;
const oneMinute = 60 * 1000;
const oneSecond = 1000;


// Format numbers

function format(item) {
    if (item < 10) {
        return `0${item}`;
    }

    return item;
}


// Calculate remaining time

function getRemainingTime() {

    const currentTime = new Date().getTime();

    const time = futureTime - currentTime;

    if (time <= 0) {

        clearInterval(countdown);

        deadline.innerHTML = `
            <h3 class="expired">
                Sorry, this giveaway has expired!
            </h3>
        `;

        return;
    }


    const days = Math.floor(time / oneDay);

    const hours = Math.floor(
        (time % oneDay) / oneHour
    );

    const minutes = Math.floor(
        (time % oneHour) / oneMinute
    );

    const seconds = Math.floor(
        (time % oneMinute) / oneSecond
    );


    daysElement.textContent = format(days);
    hoursElement.textContent = format(hours);
    minutesElement.textContent = format(minutes);
    secondsElement.textContent = format(seconds);
}


// Update every second

const countdown = setInterval(
    getRemainingTime,
    1000
);


// Initial display

getRemainingTime();