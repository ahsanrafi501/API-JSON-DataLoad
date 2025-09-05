const person = {
    name: "Ellu",
    fruit: "Kollu",
    dish: "allu",
    friends: ["Steve","Jeff","Altma"],
    isRich: false,
    money: 500
}

console.log(person, typeof person);

const personJSON = JSON.stringify(person);
console.log(personJSON, typeof personJSON);


const personJSO = JSON.parse(personJSON);
console.log(personJSO, typeof personJSO);