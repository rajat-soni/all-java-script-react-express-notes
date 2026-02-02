// let obj1 = { 
//   name: "Rajat",           // primitive
//   skills: ["JS", "React"]  // reference (array)
// };

// let obj2 = {
//   ...obj1,
//   skills: [...obj1.skills]
// };

// obj2.skills.push("Node");

// console.log(obj1.skills); // ["JS", "React"]
// console.log(obj2.skills); // ["JS", "React", "Node"]


let user1 = {
  name: "Rajat",
  address: {
    city: "Indore",
    state: "MP"
  }
};

let user2 = { 
    ...user1,
    name: "Rahul",
    address : { ...user1.address, city: "Rewa", state: "" }

};

console.log(user1)
console.log(user2)

let obj3 = {
    name: "Test",
    details: {
        age: 25,
        hobbies: ["reading", "gaming"]
    },
    city: "Mumbai"
};

let obj4 = {
    ...obj3,
    name : "Demo",
    details: {
        ...obj3.details, age: 35, hobbies: ["comics",...obj3.details.hobbies.slice(1),  "cooking"] },
        city: "Pune"
}

console.log(obj3)
console.log(obj4)