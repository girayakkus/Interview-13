import React, { useEffect, useState } from 'react'

function App() {
  return <CustomProgram />
}

const half = (number) => number / 2
const double = (number) => number * 2
const increment = (number) => number + 1
const decrement = (number) => number - 1

const CustomProgram = () => {
  const [program, setProgram] = useState([])
  const [startValue, setStartValue] = useState('')
  const [result, setResult] = useState(null)

  const addOperation = (operation, name) => {
    setProgram((prev) => [...prev, { func: operation, label: name }])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (startValue === '') return

    let current = Number(startValue)
    program.forEach((step) => {
      current = step.func(current)
    })
    setResult(current)
    setStartValue('')
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Hesaplama Programı</h2>

      <div style={{ marginBottom: '10px' }}>
        <button onClick={() => addOperation(half, 'Yarım')}>Yarım</button>
        <button onClick={() => addOperation(double, 'İki Katı')}>
          İki Katı
        </button>
        <button onClick={() => addOperation(increment, 'Arttır')}>
          Arttır
        </button>
        <button onClick={() => addOperation(decrement, 'Azalt')}>Azalt</button>
      </div>

      <h4>Program Adımları:</h4>
      {program.length === 0 ? (
        <p>Henüz işlem eklenmedi.</p>
      ) : (
        <ul>
          {program.map((step, index) => (
            <li key={index}>{step.label}</li>
          ))}
        </ul>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={startValue}
          onChange={(e) => setStartValue(e.target.value)}
          placeholder="Başlangıç değeri"
        />
        <button type="submit">Programı Çalıştır</button>
      </form>

      {result !== null && (
        <p>
          <strong>Sonuç:</strong> {result}
        </p>
      )}
    </div>
  )
}

export default App
