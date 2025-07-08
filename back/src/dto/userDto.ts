export interface UserRegisterDto {
  name: string;
  email: string;
  dni: number;
  username: string;
  password: string;
}

export interface UserLoginDto {
  username: string;
  password: string;
}
