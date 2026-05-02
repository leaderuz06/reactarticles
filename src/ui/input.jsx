
function Input({label, state, setState, type="text"}) {
  return (
    <div className="form-floating">
            <input
            value={state}
            onChange={(e) => setState(e.target.value)}
              type={type}
              className="form-control mb-3"
              placeholder={label}
            />
            <label htmlFor="floatingPassword">{label}</label>
          </div>
  )
}

export default Input