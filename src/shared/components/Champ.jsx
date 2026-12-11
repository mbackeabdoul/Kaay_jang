export default function Champ({ label, name, type, valeur, changer, placeholder, Icone }) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <div className="input-icon-wrap">
        <Icone className="field-icon" size={17} />
        <input
          id={name}
          name={name}
          type={type}
          value={valeur}
          onChange={changer}
          placeholder={placeholder}
        />
      </div>
    </div>
  )
}