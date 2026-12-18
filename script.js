const used_last = new Date("2026-12-18T17:30:00"); // NEED TO BE UPDATED MANUALY

function print_date() {
    const now = new Date();
    const diff = now - used_last;

    const clock_element = document.getElementById("clock");


    if (diff < 0) {
        clock_element.textContent = "Target date is in the future";
        return;
    }

    // Get Time To Display
    const seconds = Math.floor((diff / 1000) % 60);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const pad = (num) => String(num).padStart(2, "0");

    if (hours == 0 && days == 0){
        clock_element.textContent = `${pad(minutes)}:${pad(seconds)}`;
    } else if (days == 0){
        clock_element.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    } else {
        clock_element.textContent = `${days}:${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    }

}

print_date();

//   Update loop
setInterval(print_date, 1000);
