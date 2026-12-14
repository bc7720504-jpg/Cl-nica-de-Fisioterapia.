import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const navegar = useNavigate()

  function entrar(evento) {
    evento.preventDefault()
    if (email === 'admin@clinica.com' && senha === '1234') {
      navegar('/dashboard')
    } else {
      alert('E-mail ou senha incorretos! Use admin@clinica.com e 1234')
    }
  }

  return (
    <div className="pagina-login">
      <form className="formulario-login" onSubmit={entrar}>
        <h1>Clínica Vida & Saúde</h1>
        <h2>Acesso ao Sistema</h2>
        <CampoTexto
          label="E-mail"
          tipo="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <CampoTexto
          label="Senha"
          tipo="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <Botao type="submit">Entrar</Botao>
      </form>
    </div>
  )
}

export default Login