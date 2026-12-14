import Cabecalho from '../components/Cabecalho'
import MenuLateral from '../components/MenuLateral'
import Botao from '../components/Botao'

function Pacientes() {
  const pacientes = [
    { id: 1, nome: 'Mariana Costa', email: 'mariana@email.com', convenio: 'Unimed' },
    { id: 2, nome: 'Roberto Alves', email: 'roberto@email.com', convenio: 'Bradesco Saúde' },
    { id: 3, nome: 'Fernanda Lima', email: 'fernanda@email.com', convenio: 'Particular' }
  ]

  return (
    <div>
      <Cabecalho />
      <div className="layout">
        <MenuLateral />
        <main className="conteudo">
          <div className="cabecalho-pagina">
            <h2>Pacientes Cadastrados</h2>
            <Botao>Novo paciente</Botao>
          </div>
          <table className="tabela-dados">
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Convênio</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {pacientes.map((paciente) => (
                <tr key={paciente.id}>
                  <td>{paciente.nome}</td>
                  <td>{paciente.email}</td>
                  <td>{paciente.convenio}</td>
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

export default Pacientes