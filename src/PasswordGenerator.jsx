import { useState } from 'react'

function PasswordGenerator() {

  const [password, setPassword] = useState("")
  const [length, setLength] = useState(12)
  const [includeNumbers, setIncludeNumbers] = useState(false)
  const [strength, setStrength] = useState("")

  const generatePassword = () => {
  let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

if (includeNumbers) {
  characters += "0123456789"
}

  let newPassword = ""

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length)
    newPassword += characters[randomIndex]
  }

  setPassword(newPassword)

if (newPassword.length >= 12 && includeNumbers) {
  setStrength("Strong")
} else if (newPassword.length >= 8) {
  setStrength("Medium")
} else {
  setStrength("Weak")
}

}

const copyPassword = () => {
  navigator.clipboard.writeText(password)
}


  return (
    <div className="container">
      <h2>Password Generator</h2>

      <input 
        type="text"
        value={password}
        readOnly
      />
     
      <label>
  Password Length: {length}
      </label>

    <input
    type="range"
    min="4"
    max="20"
    value={length}
    onChange={(e) => setLength(e.target.value)}
    />
    
    <p>
     Password Strength: {strength}
    </p>

     <label>
   <input
    type="checkbox"
    checked={includeNumbers}
    onChange={(e) => setIncludeNumbers(e.target.checked)}
    />

     Include Numbers
  </label>

    <button onClick={generatePassword}>
  Generate Password
    </button>

    <button onClick={copyPassword}>
    Copy
    </button>

    </div>
  )
}

export default PasswordGenerator