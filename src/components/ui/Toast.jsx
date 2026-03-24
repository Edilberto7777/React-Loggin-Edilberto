import "./Toast.css"
import { useState, useEffect } from "react";

const Toast = ({ message, type }) => {

  const [active, setActive] = useState("");
  const [aparecer, setAparecer] = useState("");
  

  const styles = {
    success: { background: 'hsl(122, 50%, 70%)', color: 'black' },
    warning: { background: 'hsl(60, 80%, 70%)', color: 'black' },
    error: { background: 'hsl(4, 80%, 60%)', color: 'black' },
  }

  useEffect(() => {
    setAparecer("aparecer");
    setTimeout(() => {
      setActive("active");
    }, 500);
    setTimeout(() => {
      setActive("")
    }, 2000);
    setTimeout(() => {
      setAparecer("")
    }, 2200);
  }, [message]);

  return (
    <div className={(`toastContainer ${aparecer} ${active}`)} style={{ ...styles[type] }}>
      {message}
    </div>
  )
}

export default Toast;