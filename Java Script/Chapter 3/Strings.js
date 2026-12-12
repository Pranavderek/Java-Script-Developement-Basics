let names = "Pranav raj";


for(let val in names) {
    if(names[val] != " ") {
        console.log(names[val]);
    }
}


let student = {

    "s_id" : "10",
    "s_name" : "Pranav",
    "S_city" : "Chennai"
};

let data = `The name of the student is ${student.s_name} and the city is ${student.S_city}`;

console.log(data);

let literals = `The name of the person is: ${1 + 2 + 3}`;
console.log(literals);

let details =  `The name of the person is ${student.s_name}`;
console.log(details);


// Important methods in Java Script

let Details = "This is Java Script and Please learn this well";
console.log("Into Upper case: "+Details.toUpperCase()); 
console.log("To Lower Case: "+Details.toLowerCase());
console.log("The length of the string is: "+Details.length)

// Strings are immutable and string maniplication method will not change the origial string

// Example of concatination
let parks = "KBR park";
let final = parks.concat(" In Hyderabad");
console.log("This is my normal string: "+parks);
console.log("This is my concatinated string: "+final);

// Chat AT example and impl

let cities = "This is Hyderabad and this is my professional city";
console.log("The Charecter at index 5 is: "+cities.charAt(5));
console.log("The Charecter at index 10 and converting to Uppercase: "+cities.charAt(10).toUpperCase());





