import db from "../db/index.js";
import { hash } from "bcryptjs";

export const createUser = async (user_name, user_gmail, user_password) => {
  let datos = await hash(user_password, 1);
  const password = datos;

  db.run(
    "INSERT INTO users (user_name, user_gmail, user_password) VALUES (?,?,?)",
    [user_name, user_gmail, password]
  );
};

export const getAllUsers = () => {
  return db.query("SELECT * FROM users").all();
};
