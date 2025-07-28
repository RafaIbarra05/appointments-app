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

  return errors;
}
