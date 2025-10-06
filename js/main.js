const newYearEve = new Date("2025-12-31T00:00:00");

const Ms_SECONDS = 1000;
const Ms_MINUTES = Ms_SECONDS * 60;
const Ms_HOURS = Ms_MINUTES * 60;
const Ms_DAY = Ms_HOURS * 24;

const days = document.getElementById("day");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const newYear = document.querySelector(".trophy");

function formatNumber(num) {
    return num.toString().padStart(2, "0");
}

const interval = setInterval(() => {
    const today = new Date();

    let timeLeft = newYearEve - today;

    const day = Math.floor(timeLeft / Ms_DAY);
    const restOfTheDay = timeLeft % Ms_DAY;

    const hour = Math.floor(restOfTheDay / Ms_HOURS);
    const restOfTheHour = restOfTheDay % Ms_HOURS;

   const minute = Math.floor(restOfTheHour / Ms_MINUTES);
   const restOfTheMinute = restOfTheHour % Ms_MINUTES;

   const second = Math.floor(restOfTheMinute / Ms_SECONDS);

   if(timeLeft <= 0 ) {
        newYear.classList.add("visible")
        //call the confetti function
        setInterval(() => {
            confetti({
                particleCount: 250, //confetti Qtd
                spread: 70, // how wide should the confetti be scattered?
                origin: {y:0.9} //Starting point (0 = top, 1 = bottom)
            })
        }, 2000)

        clearInterval(interval);
   }

   days.textContent = formatNumber(day);
   hours.textContent = formatNumber(hour);
   minutes.textContent = formatNumber(minute);
   seconds.textContent = formatNumber(second);

}, Ms_SECONDS);