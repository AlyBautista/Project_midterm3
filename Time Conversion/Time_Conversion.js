function timeConversion(s) {
    let period = s.slice(-2);      
    let hours = parseInt(s.slice(0, 2)); 
    let minutesSeconds = s.slice(2, 8); 

    if (period === "AM") {
        if (hours === 12) {
            hours = "00"; 
        } else {
            hours = String(hours).padStart(2, '0');
        }
    } else { 
        if (hours !== 12) {
            hours = hours + 12;
        }
    }

    return hours + minutesSeconds;
}


// Example
console.log(timeConversion("07:05:45PM"));  //19:05:45
console.log(timeConversion("12:40:22AM"));  //00:40:22
console.log(timeConversion("12:45:54PM"));  //12:45:54
console.log(timeConversion("01:15:30AM"));  //01:15:30