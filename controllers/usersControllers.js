import { validatorName, validatorGmail, validatorPassword } from "../utils/validators.js";
import { createUser, getAllUsers } from "../models/User.js";

export const registerUser = (req, res) => {
  const { user_name, user_gmail, user_password } = req.body;

  try {
    if (validatorName(user_name) && validatorGmail(user_gmail) && validatorPassword(user_password)) {
      createUser(user_name, user_gmail, user_password);
      res.status(201).json({ status: "success", message: "Usuario registrado" });
    } else if  (validatorName(user_name) || validatorGmail(user_gmail) || validatorPassword(user_password)) {
      res.status(400).json({ status: "warning", message: "Campos invalidos" });
    } else {
      res.status(400).json({ status: "warning", message: "Rellene los campos" });
    }
  } catch (e) {
    if (e.message == "UNIQUE constraint failed: users.user_gmail") {
      res.status(500).json({ status: "error", message: "Gmail en uso" });
    } else {
      res.status(500).json({ status: "error", message: e.message });
    }
  }
};

export const getUsers = (req, res) => {
  try {
    const rows = getAllUsers();
    res.json(rows);
  } catch (e) {
    res.status(500).json({ status: "error", message: e.message });
  }
};
