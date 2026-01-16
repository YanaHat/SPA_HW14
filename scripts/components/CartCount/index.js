import cartStore from "../../store/cartStore.js"
import productStore from "../../store/productStore.js"
import { createElement } from "../../utils/index.js"
import icons from "../../utils/icons.js"

class CartCount {
  constructor() {
    cartStore.subscribe(() => {
      this.createCount()
    })

    productStore.subscribe(() => {
      this.createCount()
    })

    this.item = createElement(
      'div',
      {
        className: 'cartCount'
      }
    )



    this.createCount()
  }

  getData() {
    if (!productStore.state.productItems.length) {
      productStore.findAll()
    }
  }

  /**
   * 
   * @param {number} count 
   * @param {import("../../store/cartStore.js").CartItem[]} value 
   */
  createCount() {
    this.item.innerHTML = ''
    const link = document.createElement('a')
    link.href = '#cart'
    link.className = 'cartItem'
    const icon = this.cart('cart')
    link.append(icon)
    const count = document.createTextNode(
      cartStore.state.cartItem.reduce((acc, cartItem) => acc + cartItem.count, 0)
    )
    link.append(count)
    link.append(document.createTextNode(' | '))
    const total = cartStore.state.cartItem.reduce(
      (acc, cartItem) => acc + cartItem.count * productStore.productById[cartItem.id].price,
      0
    ).toLocaleString('ru-RU', { style: 'currency', currency: 'USD' })
    link.append(document.createTextNode(total))
    this.item.append(link)
  }

  cart(type) {
    const icon = document.createElement('span');
    icon.className = 'cartIcon';
    icon.innerHTML = icons[type];
    return icon;
  }

  render() {
    return this.item
  }
}

export default CartCount