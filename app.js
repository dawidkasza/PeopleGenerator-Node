const fs = require("fs");
const genders = ["male", "female"];

const maleNames = [
  "Jan",
  "Piotr",
  "Marek",
  "Tomasz",
  "Paweł",
  "Krzysztof",
  "Dawid",
  "Karol",
  "Marcin",
  "Zbyszek"
];

const femaleNames = [
  "Anna",
  "Katarzyna",
  "Maria",
  "Agnieszka",
  "Magdalena",
  "Aleksandra",
  "Elżbieta",
  "Beata",
  "Zuzanna",
  "Łucja"
];

const lastNames = [
  "Kowalski",
  "Nowak",
  "Wiśniewski",
  "Wójcik",
  "Kaczmarek",
  "Bochenek",
  "Kwiatokwski",
  "Mazyrek",
  "Zielonka",
  "Kasza"
];

const people = [];

function randChoice(arr) {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index];
}

for (let i = 0; i < 20; i++) {
  const person = {};
  const gender = randChoice(genders);

  person.gender = gender;

  if (gender === "male") {
    person.firstName = randChoice(maleNames);
  } else {
    person.firstName = randChoice(femaleNames);
  }

  const lastNameIndex = Math.floor(Math.random() * lastNames.length);
  person.lastName = lastNames[lastNameIndex];

  person.age = Math.floor(Math.random() * (65 - 18 + 1)) + 18;

  person.email = person.firstName + '.' + person.lastName + '@gmail.com';

  person.phone = Math.floor(Math.random() * 900000000) + 100000000;

  people.push(person);
}

const jsonData = JSON.stringify(people, null, 2);

fs.writeFile("people.json", jsonData, (err) => {
  if (err) throw console.log("Something went wrong");
  });

console.log("File has been successfully generated! Check people.json");