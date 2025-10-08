/*import React from "react"
import { Provider } from "react-redux"
import cartStore from "./StoreCart"
import Ui from "./Ui"
const Providercart = () => (
  <Provider store={cartStore}>
    <Ui />
  </Provider>
)
export default Providercart;*/
import React from "react"
import { Provider } from "react-redux"
import cartStore from "./StoreCart"
import Ui from "./Ui"

const Providercart = () => (
  <Provider store={cartStore}>
    <Ui />
  </Provider>
)

export default Providercart

