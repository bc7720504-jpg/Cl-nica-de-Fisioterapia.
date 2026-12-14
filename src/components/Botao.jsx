import './Botao.css'

function Botao({ children, type = 'button', onClick, variante = '' }) {
  return (
    <button type={type} onClick={onClick} className={`botao ${variante}`}>
      {children}
    </button>
  )
}

export default Botao