/* En el servicio de credenciales:

Implementar una función que reciba username y password y cree un nuevo par de credenciales con estos datos.
 Debe retornar el ID del par de credenciales creado.

Implementar una función que recibirá username y password, y deberá chequear si el nombre de usuario existe entre los datos disponibles y,
 si es así, si el password es correcto. En caso de que la validación sea exitosa, deberá retornar el ID de las credenciales. 

 */
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { ICredential } from "../interfaces/ICredential";

const SALT_ROUNDS: number = 10;

const credentialsList: ICredential[] = [];

const checkUserExist = (username: string): void => {
  const credentialFound = credentialsList.find((c) => c.username === username);
  if (credentialFound) throw new Error(`El usuario ${username} ya existe`);
};

export const getCredentialService = async (
  username: string,
  password: string
): Promise<string> => {
  checkUserExist(username);

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const id: string = uuidv4();

  const credential: ICredential = {
    id: id,
    username: username,
    password: passwordHash,
  };

  credentialsList.push(credential);
  return credential.id;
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
