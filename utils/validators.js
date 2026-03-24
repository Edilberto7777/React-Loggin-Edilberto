export const validatorName = (name) => {
  return (/^[A-Za-z]/.test(name[0]) && name.length > 2);
};

export const validatorGmail = (gmail) => {
  if (typeof gmail !== "string" || gmail.length === 0) {
    return false;
  }

  gmail = gmail.trim().toLowerCase();

  if (!gmail.endsWith("@gmail.com")) {
    return false;
  } 
  return true;
}

export const validatorPassword = (password) => {
  return (typeof password === "string" && password.length >= 4);
};