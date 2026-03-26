import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import type { Produto } from '../../models/Produto'

type CarrinhoState = {
  itens: Produto[]
  favoritos: Produto[]
}

const initialState: CarrinhoState = {
  itens: [],
  favoritos: []
}

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    adicionarAoCarrinho: (state, action: PayloadAction<Produto>) => {
      const itemJaExiste = state.itens.some(
        (item) => item.id === action.payload.id
      )

      if (!itemJaExiste) {
        state.itens.push(action.payload)
      }
    },
    alternarFavorito: (state, action: PayloadAction<Produto>) => {
      const produtoJaEstaFavorito = state.favoritos.some(
        (item) => item.id === action.payload.id
      )

      if (produtoJaEstaFavorito) {
        state.favoritos = state.favoritos.filter(
          (item) => item.id !== action.payload.id
        )
      } else {
        state.favoritos.push(action.payload)
      }
    }
  }
})

export const { adicionarAoCarrinho, alternarFavorito } = carrinhoSlice.actions

export default carrinhoSlice.reducer
