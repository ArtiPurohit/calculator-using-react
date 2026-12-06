import './Button.css'

function Button({ label, extraClass, onClick }) {
  return (
    <button
      className={extraClass}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  )
}

export default Button