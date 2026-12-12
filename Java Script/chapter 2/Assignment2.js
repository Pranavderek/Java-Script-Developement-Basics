
// let num = prompt("Enter an valid interegr")

// if(num % 5 == 0) {
//     console.log("This number is a multiple of 5");
// }

// else {
//     console.log("This number is not a multiple of 5");
// }


let marks = prompt("Enter the student marks");

switch(marks) {
    case marks >=91 && marks <=100:
        console.log("A");
    case marks >=81 && marks <=90:
        console.log("B");
    case marks >=71 && marks <=80:
        console.log("C");
    case marks >=61 && marks <=70:
        console.log("D");
    case marks >=51 && marks <=60:
        console.log("E");
    case marks <=50:
        alert("Sorry man I got failed and please try again");
}