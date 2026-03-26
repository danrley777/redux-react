import Header from './components/Header'
import Produtos from './containers/Produtos'
import { useGetProdutosQuery } from './store/services/produtosApi'

import { GlobalStyle } from './styles'

function App() {
  const { data: produtos = [], isLoading, isError } = useGetProdutosQuery()

  return (
    <>
      <GlobalStyle />
      <div className="container">
        <Header />
        {isLoading && <p>Carregando produtos...</p>}
        {isError && <p>Ocorreu um erro ao carregar os produtos.</p>}
        {!isLoading && !isError && <Produtos produtos={produtos} />}
      </div>
    </>
  )
}

export default App
