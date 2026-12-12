
// Example of a Logic operator

// this is an and condition example

let num1 = 20;
let num2 = 10;

if(num1 > num2 && num1>10) {
    console.log("Done!!!");
} 
else {
    console.log("Not Done, Please check again");
}


// This is an example of a OR condition

let name = "Pranav"
let length = name.length;
let accepted = 20;

if(name.length == length || length >= accepted) {
    console.log("Done!!!");
}
else {
    console.log("Not Done, Please check back ");
}


const age = 18;
console.log(age >= 18 ? "Eligible" : alert("Hey Please check the details and try again!!!"))


let score = 10;

switch(score) {
    case 10:
        console.log("score is 10");
        break;
    case 20:
        console.log("score is 20");
        break;
    case 30:
        console.log("score is 30");
        break;

    default:
        console.log("Done Please check the details")
}

let username = prompt("Please give me the username")
console.log(username);




