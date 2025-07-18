import { AppDataSource, UserModel } from "../config/data-source";
import {
  UserLoginDto,
  UserLoginSccDto,
  UserRegisterDto,
  UserResponseDto,
} from "../dto/userDTO";
import { User } from "../entities/User.entity";
import {
  checkUserCredentialService,
  getCredentialService,
} from "./credentialService";

export const registerUserService = async (
  user: UserRegisterDto
): Promise<UserResponseDto> => {
  const resultadoTransaccion = AppDataSource.transaction(
    async (entityManager) => {
      const idUserCredential = await getCredentialService(
        entityManager,
        user.username,
        user.password
      );

      const newUser: User = entityManager.create(User, {
        name: user.name,
        birthdate: user.birthdate,
        email: user.email,
        nDni: user.nDni,
        credentials: idUserCredential,
      });
      await entityManager.save(newUser);
      return newUser;
    }
  );
  return {
    name: (await resultadoTransaccion).name,
    email: (await resultadoTransaccion).email,
  };
};

export const getUsersService = async (): Promise<UserResponseDto[]> => {
  return await UserModel.find();
};

export const getUsersByIdService = async (id: number): Promise<User | null> => {
  const userFound = await UserModel.findOne({
    where: { id: id },
    //  relations: ["appointments"],
  });
  if (!userFound) throw new Error(`El usuario con el ${id} no fue encontrado`);
  else return userFound;
};

export const loginUserService = async (
  user: UserLoginDto
): Promise<UserLoginSccDto> => {
  const credentialId: number = await checkUserCredentialService(
    user.username,
    user.password
  );

  const userFound: User | null = await UserModel.findOne({
    where: { credentials: { id: credentialId } },
  });

  return {
    id: userFound?.id ?? 0,
    name: userFound?.name ?? "",
    email: userFound?.email ?? "",
    birthdate: userFound?.birthdate ?? new Date(),
    nDni: userFound?.nDni ?? 0,
  };
};
/* En el servicio de usuarios:

Implementar una función que pueda retornar el arreglo completo de usuarios.

Implementar una función que pueda retornar un elemento del arreglo que haya sido identificado por id.

Implementar una función que pueda crear un nuevo usuario dentro del arreglo PERO ten en cuenta que al momento de crear el usuario,
 debe crear su correspondiente par de credenciales llamando a la función correspondiente del servicio de credenciales.
 Al recibir de esta función el id de las credenciales, debe guardar el dato en la propiedad credentialsId. */
