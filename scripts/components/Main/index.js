import { routing } from "../../routing/index.js"
import productStore from '/scripts/store/productStore.js'
import cartStore from '/scripts/store/cartStore.js'

productStore.findAll()

cartStore.loadData()

const routeMap = {
  catalog: 'Catalog-page',
  card: 'Card-page',
  home: 'Index-page'
}

class Main {
  constructor() {
    this.item = document.createElement('main')
    this.item.classList.add('main')
    this.router()
  }

  router() {
    window.addEventListener('hashchange', () => routing(this.item))
    window.addEventListener('load', () => routing(this.item))
  }

  render() {
    return this.item
  }
}

export default Main