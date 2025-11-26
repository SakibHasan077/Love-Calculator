//! love calculator
let lover1 = prompt("Enter Your Name:")
if(lover1 === null) lover1 = "Micheal Johnson"
let lover2 = prompt("Enter Your Lover Name:")
if(lover2 === null) lover2 = "Emily Carter"
alert(`${lover1} and ${lover2} love percentage ${Math.round(Math.random()*100)}%`)