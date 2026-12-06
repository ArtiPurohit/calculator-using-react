import Button from './Button'
import './Keypad.css'

function Keypad({ onButtonClick }) {
  const buttons = [
    'C', 'DEL', '/', '*',
    '7', '8', '9', '-',
    '4', '5', '6', '+',
    '1', '2', '3', '=',
    '0', '.',
  ]

  return (
    <div className="keypad">
      {buttons.map((button) => (
        <Button
          key={button}
          label={button}
          onClick={() => onButtonClick(button)}
        />
      ))}
    </div>
  )
}

export default Keypad