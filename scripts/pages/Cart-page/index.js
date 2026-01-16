import cartStore from "../../store/cartStore.js"
import productStore from "../../store/productStore.js"
import { createElement } from "../../utils/index.js"

class CartPage {
  constructor() {
    this.item = document.createElement('div')
    this.item.classList.add('container')

    this.cartContainer = createElement('div', { className: 'cartContainer' })

    this.item.append(this.cartContainer)

    cartStore.subscribe(() => {
      this.createCart()
    })

    productStore.subscribe(() => {
      this.createCart()
    })

    this.createCart()
  }

  getData() {
    if (!productStore.state.productItems.length) {
      productStore.findAll()
    }
  }

  createCart() {
    this.cartContainer.innerHTML = ''

    if (!cartStore.state.cartItem.length) {
      this.cartContainer.innerHTML = '<h2>Корзина пуста!</h2>'
      return
    }

    cartStore.state.cartItem.forEach(cart => {
      const data = productStore.productById[cart.id]

      const cartItem = createElement(
        'div',
        {className: 'cartItem'},
        createElement('div', { className: 'cartImg' }, createElement('img', { src: data.image, alt: data.title })),
        createElement('div', { className: 'cartItemContent' },
          createElement('h3', { className: 'cartTitle' },
            createElement('a', { href: `#catalog/${data.id}` }, data.title)
          ),
          createElement('p', { className: 'cartCategory' }, data.category),
          createElement('div', { className: 'controllButtons' },
            createElement('div', { className: 'countContainer' },
              createElement('button', {className: 'countButton decreaseButton', onClick: () => cartStore.decrease(data.id) }, '−'),
              createElement('div', { className: 'count' }, cart.count),
              createElement('button',{className: 'countButton increaseButton', onClick: () => cartStore.increase(data.id)},'+')
            ),
            createElement('p', { className: 'cartPrice' }, (data.price * cart.count).toLocaleString('ru-RU', {style: 'currency', currency: 'USD'}))
          ),
        ),
        createElement('button', { className: 'removeButton', onClick: () => cartStore.removeItem(data.id) }, 'Удалить')
      )

      this.cartContainer.append(cartItem)
    })
  }

  render() {
    return this.item
  }
}

export default CartPage