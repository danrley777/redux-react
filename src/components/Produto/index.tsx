import type { Produto as ProdutoType } from '../../models/Produto'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  adicionarAoCarrinho,
  alternarFavorito
} from '../../store/slices/carrinhoSlice'
import * as S from './styles'

type Props = {
  produto: ProdutoType
}

export const paraReal = (valor: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
    valor
  )

const ProdutoComponent = ({ produto }: Props) => {
  const dispatch = useAppDispatch()
  const estaNosFavoritos = useAppSelector((state) =>
    state.carrinho.favoritos.some((item) => item.id === produto.id)
  )
  const estaNoCarrinho = useAppSelector((state) =>
    state.carrinho.itens.some((item) => item.id === produto.id)
  )

  const handleAlternarFavorito = () => {
    dispatch(alternarFavorito(produto))
  }

  const handleAdicionarAoCarrinho = () => {
    if (estaNoCarrinho) {
      alert('Item já adicionado')
      return
    }

    dispatch(adicionarAoCarrinho(produto))
  }

  return (
    <S.Produto>
      <S.Capa>
        <img src={produto.imagem} alt={produto.nome} />
      </S.Capa>
      <S.Titulo>{produto.nome}</S.Titulo>
      <S.Prices>
        <strong>{paraReal(produto.preco)}</strong>
      </S.Prices>
      <S.BtnComprar onClick={handleAlternarFavorito} type="button">
        {estaNosFavoritos
          ? '- Remover dos favoritos'
          : '+ Adicionar aos favoritos'}
      </S.BtnComprar>
      <S.BtnComprar onClick={handleAdicionarAoCarrinho} type="button">
        Adicionar ao carrinho
      </S.BtnComprar>
    </S.Produto>
  )
}

export default ProdutoComponent
