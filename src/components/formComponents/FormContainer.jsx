import { useEffect, useState } from "react";
import { AcentButton } from "../ui/AcentButton";
import { InputText } from "../ui/InputText";
import Toast from "../ui/Toast";
import "./FormContainer.css";
import "./Circle.css"
import { Circle } from "./Circle";
import { validatorsName, validatorsGmail, validatorsPassword } from "../../clientLogic/validatorsClient";
import { Register } from "./Register";

export const FormContainer = () => {

  const [formData, setFormData] = useState({ user: "", gmail: "", password: "" });
  const [toast, setToast] = useState({ message: "", type: "" });
  const [user, setUser] = useState([]);
  const [contador, setContador] = useState(0);

  const handleChange = (e) => {
    const finish_gmail = 'gmail.com';
    let letter;
    let arrayLetter;
    
    if (e.target.id == "gmail") {
      letter = e.target.value;
      arrayLetter = letter.split('');

      if (arrayLetter.includes('@')) {
        if (contador < 1) {
          e.target.value = `${e.target.value}${finish_gmail}`
          setContador(contador + 1);
        }
      } else {
        setContador(0);
      }
      
    }
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const clearForm = () => setFormData({ user: "", gmail: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      if (
        validatorsName(formData.user) &&
        validatorsGmail(formData.gmail) &&
        validatorsPassword(formData.password)) {
        
        const API_URL = process.env.REACT_APP_API_URL;
        
        const response = await fetch(`${API_URL}/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_name: formData.user,
            user_gmail: formData.gmail,
            user_password: formData.password,
          }),
        });

        const data = await response.json();
        setToast({ message: data.message, type: data.status });

        if (response.ok) {
          const usersResponse = await fetch(`${API_URL}/users`);
          const users = await usersResponse.json();
          setUser(users);
        }
      } else if (
      validatorsName(formData.user) ||
      validatorsGmail(formData.gmail) ||
      validatorsPassword(formData.password)) {
        
        setToast({ message: "Campos invalidos", type: "warning" });
      } else {
        setToast({ message: "Ningun campo valido", type: "warning" });
      }

    } catch (e) {
      setToast({ message: e.message, type: "error" });
    }

    const register = document.getElementsByClassName("register_container")[0]
    register.classList.add('activo');
    setInterval(() => {
      register.classList.remove('activo');
    }, 5000);   

    clearForm();
  };

  const [foco, setFoco] = useState("");

  const handleFocus = () => {
    setFoco("enfocado");
  }

  const handleDisfocus = () => {
    setFoco("");
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setToast({message: "", type: ""});
    }, 5000);
    return () => clearTimeout(timer);
  }, [toast.message]);

  return (
    <>
      <form className={`formContainerExt ${foco}`}
        onMouseMove={handleFocus}
        onSelect={handleFocus}
        onMouseOut={handleDisfocus}
        onSubmit={handleSubmit}>
        <div className="formContainer">
          <div className="formTitleContainer">
            <h1>Login</h1>
            <p>by titico</p>
          </div>
          <div className="formFields">
            <InputText labelText="User:" idInput="user" placeHolder={"Andres David"} onChange={handleChange} value={formData.user} />
            <InputText labelText="Gmail:" idInput="gmail" placeHolder={"fulanodetal@gmail.com"} onChange={handleChange} value={formData.gmail} />
            <InputText labelText="Password:" idInput="password" placeHolder={">=4"} onChange={handleChange} value={formData.password} type="password" />
          </div>
          <div className="buttonContainer">
            <AcentButton content="Submit" />
          </div>
        </div>
      </form>
      <Circle/>
      {toast.message && <Toast message={toast.message} type={toast.type} />}
      {user && <Register user={user} />}
    </>
  );
};