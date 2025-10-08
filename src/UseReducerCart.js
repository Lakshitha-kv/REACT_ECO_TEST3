
import { ADD_TO_CART, REMOVE_FROM_CART } from "./CartAction"

const initialState = {
  item: []
}

const UseReducerCart = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART:
      return { ...state, item: [...state.item, action.payload] }
    case REMOVE_FROM_CART:
      return { ...state, item: state.item.filter(i => i.id !== action.payload) }
    default:
      return state
  }
}

export default UseReducerCart;