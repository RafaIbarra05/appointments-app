/* En el servicio de credenciales:

Implementar una función que reciba username y password y cree un nuevo par de credenciales con estos datos.
 Debe retornar el ID del par de credenciales creado.

Implementar una función que recibirá username y password, y deberá chequear si el nombre de usuario existe entre los datos disponibles y,
 si es así, si el password es correcto. En caso de que la validación sea exitosa, deberá retornar el ID de las credenciales. 

 */
import bcrypt from "bcrypt";
import { ICredential } from "../interfaces/ICredential";
import { Credential } from "../entities/Credentials.entities";
import { EntityManager } from "typeorm";

const SALT_ROUNDS: number = 10;

const credentialsList: ICredential[] = [];
/* 
const checkUserExist = async (username: string): Promise<void> => {
  const credentialFound = await CredentialModel.findOne({
    where: {
      username: username,
    },
  });
  if (credentialFound) throw new Error(`El usuario ${username} ya existe`);
}; */

export const getCredentialService = async (
  entityManager: EntityManager,
  username: string,
  password: string
): Promise<Credential> => {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const credential: Credential = entityManager.create(Credential, {
    username: username,
    password: passwordHash,
  });

  return await entityManager.save(credential);
};

export const checkUserCredentialService = async (
  username: string,
  password: string
): Promise<string> => {
  // Buscar usuario
  const existing: ICredential | undefined = credentialsList.find(
    (c) => c.username === username
  );
  if (!existing) throw new Error("Usuario o contraseña no encontrados");

  // Comparar contraseña
  const isMatch = await bcrypt.compare(password, existing.password);
  if (!isMatch) throw new Error("Usuario o contraseña no encontrados");

  return existing.id;
};
