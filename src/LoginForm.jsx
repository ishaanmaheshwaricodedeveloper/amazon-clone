import { useState } from 'react'
import './App.css'

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    if (email === '' || password === '') {
      alert('Please fill all fields')
    } else {
      alert('Login Successful')
    }
  }

  return (
    <div className="container">
      <div className="login-box">
        <h2>Login Form</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  )
}

export default LoginForm