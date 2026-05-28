import { users } from "../data/users"


export const loginUser = async (data)=>{
    const user = users.find(
        (item)=> item.email === data.email  && item.password === data.password
    )

    if(!user){
        throw new Error("Invalid Username and Password")
    }

    return user
}