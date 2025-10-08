export const ADD_TO_CART = "ADD_TO_CART"
export const REMOVE_FROM_CART = "REMOVE_FROM_CART"

export const AddToCart=item =>({
  type: ADD_TO_CART,
  payload: item
})

export const RemoveFromCart=id =>({
  type: REMOVE_FROM_CART,
  payload: id
})

