// Time Variables
let hour = 0;
let minute = 0;
let second = 0;

// Target Counts
let count1 = document.querySelector("#count1");
let count2 = document.querySelector("#count2");
let count3 = document.querySelector("#count3");

// Target Buttons
let btn1 = document.querySelector("#btn1");
let btn2 = document.querySelector("#btn2");
let btn3 = document.querySelector("#btn3");

// Timer Variable
let timer = null;


// Start Button
btn1.addEventListener("click", () => {

    // Prevent multiple intervals
    if(timer !== null){
        return;
    }

    alert("Start The Timer");

    timer = setInterval(() => {

        second++;

        // Seconds
        if(second > 59){
            second = 0;
            minute++;
        }

        // Minutes
        if(minute > 59){
            minute = 0;
            hour++;
        }

        // Display
        count1.innerHTML = hour;
        count2.innerHTML = minute;
        count3.innerHTML = second;

    }, 1000);

   

});


// Stop Button
btn2.addEventListener("click", () => {

    alert("Stop The Timer");

    clearInterval(timer);

    timer = null;

});


// Restart Button
btn3.addEventListener("click", () => {

    alert("Restart The Timer");

    clearInterval(timer);

    timer = null;

    hour = 0;
    minute = 0;
    second = 0;

    count1.innerHTML = 0;
    count2.innerHTML = 0;
    count3.innerHTML = 0;

});