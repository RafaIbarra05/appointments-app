import UserDto from "../dto/userDto";
import IUser from "../interfaces/IUser"

let users: IUser[] = [{
    id:2,
    name: "Leon",
    email: "Lecho2025@gmail.com",
    active:true
}];
let id: number = 1;

export const createUsersService = async (userData: UserDto) : Promise<IUser> => {
    const newUser:IUser = {
        id,
        name: userData.name,
        email: userData.email,
        active: userData.active
    }
    users.push(newUser);
    id++
    return newUser;
}
export const getUsersService = async (): Promise<IUser[]> => {
return users;
}

export const deleteUsersService = async (id:number):Promise<void> => {
    users = users.filter((user)=>{
        return user.id !== id
    })
}