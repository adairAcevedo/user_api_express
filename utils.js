function validateUserParams(user){
    const USER_BASE = {name: "", email: "", age: ""}
    
    if(!user.name || typeof user.name !== "string"){
        console.log("tipo de dato user.name -> ",typeof user.name)
        return "name value is incorrect or is missing"
    }
    if(!user.age || typeof user.age !== "number"){
        console.log("tipo de dato user.age -> ",typeof user.age)
        return "age value is incorrect or is missing"
    }
    if(!user.email || typeof user.email !== "string"){
        console.log("tipo de dato user.email -> ",typeof user.email)
        return "email value is incorrect or is missing"
    }
    let newUser = {
        name: user.name.trim(),
        age: user.age,
        email: user.email.trim().toLowerCase()
    }
    return newUser;
}
module.exports ={validateUserParams}