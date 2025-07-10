import { UserRegisterDto, UserResponseDto } from "../dto/userDTO";
import IUser from "../interfaces/IUser";
import { getCredentialService } from "./credentialService";

const users: IUser[] = [];
let id: number = 1;

export const registerUserService = async (
  user: UserRegisterDto
): Promise<UserResponseDto> => {
  const idUserCredential = await getCredentialService(
    user.username,
    user.password
  );

  const newUser: IUser = {
    id: id++,
    name: user.name,
    birthdate: user.birthdate,
    email: user.email,
    nDni: user.dni,
    credentialsId: idUserCredential,
  };
  users.push(newUser);

  return {
    name: newUser.name,
    email: newUser.email,
  };
};
export const getUsersService = async (): Promise<UserResponseDto[]> => {
  return users.map((user) => {
    return {
      name: user.name,
      email: user.email,
    };
  });
};

export const getUsersByIdService = async (id: number): Promise<IUser> => {
  const userFound = users.find((user) => user.id === id);
  if (!userFound) throw new Error(`El usuario con el ${id} no fue encontrado`);
  else return userFound;
};

/* En el servicio de usuarios:

Implementar una función que pueda retornar el arreglo completo de usuarios.

Implementar una función que pueda retornar un elemento del arreglo que haya sido identificado por id.

Implementar una función que pueda crear un nuevo usuario dentro del arreglo PERO ten en cuenta que al momento de crear el usuario,
 debe crear su correspondiente par de credenciales llamando a la función correspondiente del servicio de credenciales.
 Al recibir de esta función el id de las credenciales, debe guardar el dato en la propiedad credentialsId. */
