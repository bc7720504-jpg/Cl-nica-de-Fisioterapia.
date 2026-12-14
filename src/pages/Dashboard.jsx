import Cabecalho from '../components/Cabecalho'
import MenuLateral from '../components/MenuLateral'
import CartaoIndicador from '../components/CartaoIndicador'

function Dashboard() {
  return (
    <div>
      <Cabecalho />
      <div className="layout">
        <MenuLateral />
        <main className="conteudo">
          <h2>Dashboard</h2>
          <p>Bem-vindo ao painel administrativo da clínica!</p>
          <div className="indicadores">
            <CartaoIndicador titulo="Pacientes Cadastrados" valor="340" />
            <CartaoIndicador titulo="Médicos Ativos" valor="18" />
            <CartaoIndicador titulo="Consultas Hoje" valor="42" />
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard