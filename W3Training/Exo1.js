// Get the current date and time
let today = new Date();

// Get the day of the week (0-6, where 0 is Sunday and 6 is Saturday)
let day = today.getDay();

// Array of day names
let daylist = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Display the current day
console.log("Today is: " + daylist[day] + ".")

// Get the current hour, minute, and second
let hour = today.getHours();
let minute = today.getMinutes();
let second = today.getSeconds();


console.log("Current Time: " + hour  + " : " + minute + " : " + second); 