import "./InputText.css"

export const InputText = ({ labelText, idInput, placeHolder, onChange, value, type }) => {
  return (
    <label htmlFor={idInput} className="labelContainerInput">
      <p className="textInput">{labelText}</p>
      <input 
        id={idInput} 
        placeholder={placeHolder} 
        className="inputCampText"
        onChange={onChange}
        value={value}
        type={type}
      />
    </label>
  )
}
