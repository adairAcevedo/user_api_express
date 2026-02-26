function validateUserParams(user){
    const USER_BASE = {name: "", email: "", age: ""}
    console.log('tipo de dato user.name ----------')
    console.log(typeof user.name)
    console.log(!user.name)
    console.log('----------')
    if(!user.name || typeof user.name !== "string"){
        return "name value is incorrect or is missing"
    }
    if(!user.age || typeof user.age !== "number"){
        return "age value is incorrect or is missing"
    }
    if(!user.email || typeof user.email !== "string"){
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