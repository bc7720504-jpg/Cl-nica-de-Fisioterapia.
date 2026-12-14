import Cabecalho from '../components/Cabecalho'
import MenuLateral from '../components/MenuLateral'
import Botao from '../components/Botao'

function Medicos() {
  const medicos = [
    { id: 1, nome: 'Dr. Carlos Mendes', email: 'carlos.mendes@clinica.com', especialidade: 'Cardiologia' },
    { id: 2, nome: 'Dra. Juliana Rocha', email: 'juliana.rocha@clinica.com', especialidade: 'Pediatria' },
    { id: 3, nome: 'Dr. Rafael Souza', email: 'rafael.souza@clinica.com', especialidade: 'Ortopedia' }
  ]

  return (
    <div>
      <Cabecalho />
      <div className="layout">
        <MenuLateral />
        <main className="conteudo">
          <div className="cabecalho-pagina">
            <h2>Médicos Cadastrados</h2>
            <Botao>Novo médico</Botao>
          </div>
          <table className="tabela-dados">
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Especialidade</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {medicos.map((medico) => (
                <tr key={medico.id}>
                  <td>{medico.nome}</td>
                  <td>{medico.email}</td>
                  <td>{medico.especialidade}</td>
                  <td>
                    <Botao variante="editar">Editar</Botao>
                    <Botao variante="excluir">Excluir</Botao>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      </div>
    </div>
  )
}

export default Medicos