export const validatorsName = (name) => {
  if (!name) return false;
  if (!/^[A-Z]/.test(name[0])) return false;
  if (/^[0-9]/.test(name[0])) return false; 
  if (name.length < 3) return false;

  return true;
}

export const validatorsGmail = (gmail) => {
  if (!gmail) return false;
  gmail = gmail.trim().toLowerCase();
  if (!gmail.endsWith('@gmail.com')) return false;
  if (gmail.length <= 10) return false;
  if (/^[0-9]/.test(gmail[0])) return false;

  return true;
} 

export const validatorsPassword = (password) => {
  if (!password) return false;
  if (password.length < 4) return false;
  if (typeof password !== "string") return false;

  return true;
}