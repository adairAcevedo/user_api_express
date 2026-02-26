const express = require('express')
const app = express();
const utils = require('./utils')

app.set("PORT", process.env.PORT || 3000)

app.use(express.json())

let users = [{name: "tavo perez", email: "tavo@gmail.com", age: 28, id: 1}];

app.get("/isAlive", (request, response) =>{
    response.sendStatus(204)
})

app.get("/users",(request, response) =>{
    console.log(`get list users`)
    response.json(users);
})

app.post("/users", (request, response) =>{
    let newUser = request.body
    console.log(newUser)
    const paramsValid = utils.validateUserParams(newUser);
    if(typeof paramsValid !== "string"){
        newUser.id = users.length +1;
        users.push(newUser)
        return response.status(201).json({messaje: "user create"});
    }else{
        const msj = typeof paramsValid === "string" ? paramsValid : "params incompletes";
        return response.status(400).json({messaje: msj})
    }
})

// app.get("/users:id", (request, response) =>{
//     response.json()
// })

app.use((request, response)=> {
    response.status(404).send('not found page')
})


// app.put("/users",(request, response) =>{
//     response.status(200).json({message: "user update suceesfuly"})
// })

// app.delete()


app.listen(app.get("PORT"))
console.log(`server run in ${app.get("PORT")}`)
