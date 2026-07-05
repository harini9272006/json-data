const jsonData = `[
    {
        "username": "Alice",
        "mobileNum": "9876543210",
        "age": 25
    },
    {
        "username": "Bob",
        "mobileNum": "9123456780",
        "age": 30
    },
    {
        "username": "Charlie",
        "mobileNum": "9001122334",
        "age": 17
    }
]`;
//console.log(users);

const users = JSON.parse(jsonData);
//console.log(users);


for (let i = 0; i < users.length; i++) {
    console.log(`${users[i].username} - ${users[i].mobileNum} - ${users[i].age}`);
}

const jsonOutput = JSON.stringify(users);
console.log(jsonOutput);

