export interface UserRegisterDto {
  name: string;
  email: string;
  birthdate: Date;
  dni: number;
  username: string;
  password: string;
}

export interface UserLoginDto {
  username: string;
  password: string;
}

export interface UserResponseDto {
  name: string;
  email: string;
}
