export const REGEX = {
  LETTER_AND_SPACE: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s'-]+$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s])[^\s]{8,}$/,
};
