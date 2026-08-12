function updateClock() {

    // Get current date and time
    const now = new Date();

    // Get hours
    let hours = now.getHours();

    // Get minutes
    let minutes = now.getMinutes();

    // Get seconds
    let seconds = now.getSeconds();

    // Get milliseconds
    let milliseconds = now.getMilliseconds();

    // Get date
    let day = now.getDate();

    let month = now.getMonth() + 1;

    let year = now.getFullYear();


    // Add 0 before single digit numbers

    hours = String(hours).padStart(2, "0");

    minutes = String(minutes).padStart(2, "0");

    seconds = String(seconds).padStart(2, "0");

    milliseconds = String(milliseconds).padStart(3, "0");

    day = String(day).padStart(2, "0");

    month = String(month).padStart(2, "0");


    // Show time

    document.getElementById("clock").innerText =
        `${hours}:${minutes}:${seconds}:${milliseconds}`;


    // Show date

    document.getElementById("date").innerText =
        `${day}/${month}/${year}`;
}


// Run clock once immediately

updateClock();


// Update clock every 10 milliseconds

setInterval(updateClock, 1000);