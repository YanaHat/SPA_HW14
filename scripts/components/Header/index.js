import CartCount from "../CartCount/index.js"
import cartStore from "../../store/cartStore.js"
import { createElement } from "../../utils/index.js"

class Header {
  constructor() {
    this.item = document.createElement('header')
    this.item.classList.add('header')
    this.createHeader()
  }

  createHeader() {
    const cartCount = new CartCount(cartStore).render()

    const header = createElement(
      'div', null,
      createElement(
        'div', { className: 'logo' },
        createElement('a', { href: '#' },
          createElement('img', { src: './images/logo.png' })
        )
      ),
      createElement('nav', null,
        createElement('ul', null,
          createElement('li', null, 
            createElement('a', {href: '#'}, 'Home')
          ),
          createElement('li', null, 
            createElement('a', {href: '#catalog'}, 'Catalog')
          )
        )
      ),
      cartCount
    )

    this.item.append(header)
  }

  render() {
    return this.item
  }
}

export default Header