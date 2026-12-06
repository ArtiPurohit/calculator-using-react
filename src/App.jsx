import { useState } from 'react'
import Display from './components/Display'
import Keypad from './components/Keypad'
import computeResult from './utils/calculator'
import './App.css'

function App() {
  const [value, setValue] = useState('0')
  const [history, setHistory] = useState('')
  const [firstOperand, setFirstOperand] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false)

  function handleButtonClick(button) {
    console.log('Button clicked:', button)

    // Handle numbers and decimals
    if (!isNaN(button) || button === '.') {

      if (waitingForSecondOperand) {
        setValue(button === '.' ? '0.' : button)
        setWaitingForSecondOperand(false)
      } else if (button === '.' && value.includes('.')) {
        return
      } else {
        setValue(value === '0' && button !== '.'
          ? button
          : value + button)
      }

    }

    // Handle mathematical operators
    else if (['+', '-', '*', '/'].includes(button)) {

      if (operator !== null && !waitingForSecondOperand) {
        const result = computeResult(
          String(firstOperand),
          value,
          operator
        )

        if (typeof result === 'string') {
          setValue(result)
          setFirstOperand(null)
          setOperator(null)
          setHistory('')
          setWaitingForSecondOperand(true)
          return
        }

        setValue(String(result))
        setFirstOperand(result)
        setHistory(String(result) + ' ' + button)
      } else {
        setFirstOperand(Number(value))
        setHistory(value + ' ' + button)
      }

      setOperator(button)
      setWaitingForSecondOperand(true)

    }

    // Handle equals
    else if (button === '=') {

      if (operator !== null && firstOperand !== null && !waitingForSecondOperand) {

        const result = computeResult(
          String(firstOperand),
          value,
          operator
        )

        setHistory(firstOperand + ' ' + operator + ' ' + value + ' =')
        setValue(String(result))

        setFirstOperand(null)
        setOperator(null)
        setWaitingForSecondOperand(true)

      }

    }

    // Handle clear
    else if (button === 'C') {

      setValue('0')
      setHistory('')
      setFirstOperand(null)
      setOperator(null)
      setWaitingForSecondOperand(false)

    }

    // Handle delete
    else if (button === 'DEL') {

      if (waitingForSecondOperand && operator !== null) {
        setValue(String(firstOperand))
        setHistory('')
        setOperator(null)
        setWaitingForSecondOperand(false)
      } else {
        setValue(value.length > 1 ? value.slice(0, -1) : '0')
      }

    }

  }

  return (
    <div className="calculator">
      <h1>Calculator</h1>

      <Display
        history={history}
        value={value}
      />

      <Keypad
        onButtonClick={handleButtonClick}
      />
    </div>
  )
}

export default App