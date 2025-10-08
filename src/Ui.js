import React from "react"
import { useDispatch, useSelector } from "react-redux"
import { AddToCart, RemoveFromCart } from "./CartAction"
const Ui = () => {
  const dispatch = useDispatch()
  const cart = useSelector(state => state.item)
  const products = [
    { id: 1,name:"Mudcups",price:30,eco: 5 },
    { id: 2,name:"JuteBag",price:80, eco: 4 },
    { id: 3,name:"Plant-Extracted dye",price: 200, eco: 5 },
    { id: 4,name:"Bamboo Brush",price: 90, eco: 5 }
  ]
  const totalItems=cart.length
  const totalPrice=cart.reduce((sum,item)=>sum+item.price,0)
  const ecoScore=cart.reduce((score,item)=>score+item.eco,0)
  return (
    <div>
      <h2>Products</h2>
      {products.map(p => (
        <div key={p.id}>
          {p.name} - Rs.{p.price} - EcoScore:{p.eco}
          <button onClick={() => dispatch(AddToCart(p))}>Add to Cart</button>
        </div>
      ))}
      <h2>Cart</h2>
      {cart.length===0?(<p>No items in cart</p>):(<div>{cart.map(i=>(
            <div key={i.id}>{i.name}-Rs.{i.price}
              <button onClick={() => dispatch(RemoveFromCart(i.id))}>Remove</button>
            </div>
          ))}
          <p>Total Items: {totalItems}</p>
          <p>Total Price: Rs.{totalPrice}</p>
          <p>Total EcoScore:{ecoScore}</p>
        </div>
      )}
    </div>
  )
}
export default Ui;