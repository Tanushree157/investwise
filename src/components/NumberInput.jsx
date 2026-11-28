import { useState } from 'react'

function NumberInput({ label, value, onChange }) {
  const [text, setText] = useState(String(value))

  return (
    <label className="block mb-3">
      {label}
      <input
        type="number"
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          onChange(Number(e.target.value))
        }}
        className="w-full mt-1 p-2 rounded bg-slate-700"
      />
    </label>
  )
}

export default NumberInput