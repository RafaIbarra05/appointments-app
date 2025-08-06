export function validateRegister(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "El nombre es obligatorio";
  }

  if (!values.birthdate) {
    errors.birthdate = "La fecha de nacimiento es obligatoria";
  }

  if (!values.email.trim()) {
    errors.email = "El correo es obligatorio";
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = "Correo inválido";
  }

  if (!values.nDni.trim()) {
    errors.nDni = "El DNI es obligatorio";
  } else if (!/^\d+$/.test(values.nDni)) {
    errors.nDni = "El DNI debe contener solo números";
  }

  if (!values.username.trim()) {
    errors.username = "El nombre de usuario es obligatorio";
  }

  if (!values.password) {
    errors.password = "La contraseña es obligatoria";
  } else if (values.password.length < 6) {
    errors.password = "La contraseña debe tener al menos 6 caracteres";
  }
  // Validar que no haya números en el nombre
  if (/\d/.test(values.name)) {
    errors.name = "El nombre no debe contener números";
  }

  // Validar fecha de nacimiento razonable
  const birthDate = new Date(values.birthdate);
  if (birthDate > new Date()) {
    errors.birthdate = "La fecha de nacimiento no puede ser futura";
  }

  // Validar longitud del DNI
  if (values.nDni.length < 7 || values.nDni.length > 9) {
    errors.nDni = "El DNI debe tener entre 7 y 9 dígitos";
  }

  // Validar mayúsculas y números en contraseña
  if (!/[A-Z]/.test(values.password)) {
    errors.password = "La contraseña debe tener al menos una mayúscula";
  }
  if (!/\d/.test(values.password)) {
    errors.password = "La contraseña debe tener al menos un número";
  }

  return errors;
}
