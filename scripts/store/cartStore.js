import productStore from '/scripts/store/productStore.js'

class CartStore {
  constructor() {
    this.state = {
      cartItem: []
    }

    this.subscribers = []

    this.state = new Proxy(this.state, {
      set: (target, prop, value) => {
        const oldValue = target[prop]
        target[prop] = value

        this.notify(prop, oldValue, value)
        this.saveToStorage()
        this.saveToCookie()

        return true
      }
    })
  }

  subscribe(fn) {
    this.subscribers.push(fn)
  }

  notify(prop, oldValue, newValue) {
    this.subscribers.forEach(fn => fn(prop, oldValue, newValue))
  }

  saveToStorage() {
    localStorage.setItem('cart', JSON.stringify(this.state.cartItem))
  }

  loadFromStorage() {
    const data = JSON.parse(localStorage.getItem('cart') || '[]')
    if (data.length) {
      this.state.cartItem = data
      return true
    }
    return false
  }

  setCookie(name, value, days = 7) {
    const date = new Date()
    date.setDate(date.getDate() + days)
    document.cookie = `${name}=${encodeURIComponent(
      JSON.stringify(value)
    )}; expires=${date.toUTCString()}; path=/`
  }

  getCookie(name) {
    const matches = document.cookie.match(
      new RegExp(
        '(?:^|; )' +
          name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') +
          '=([^;]*)'
      )
    )
    return matches ? JSON.parse(decodeURIComponent(matches[1])) : []
  }

  saveToCookie() {
    this.setCookie('cart', this.state.cartItem)
  }

  loadFromCookie() {
    const data = this.getCookie('cart')
    if (data.length) {
      this.state.cartItem = data
      return true
    }
    return false
  }

  loadData() {
    this.loadFromStorage() || this.loadFromCookie()

    const validIds = new Set(Object.keys(productStore.productById).map(id => Number(id)))
    this.state.cartItem = this.state.cartItem.filter(item => validIds.has(item.id))
  }

  addItem(id) {
    const existing = this.state.cartItem.find(item => item.id === id)
    if (existing) {
      this.increase(id)
    } else {
      this.state.cartItem = [...this.state.cartItem, { id, count: 1 }]
    }
  }

  increase(id) {
    this.state.cartItem = this.state.cartItem.map(item =>
      item.id === id ? { ...item, count: item.count + 1 } : item
    )
  }

  decrease(id) {
    this.state.cartItem = this.state.cartItem
      .map(item => item.id === id ? { ...item, count: item.count - 1 } : item)
      .filter(item => item.count > 0)
  }

  setCount(id, value) {
    this.state.cartItem = this.state.cartItem.map(item =>
      item.id === id ? { ...item, count: Number(value) } : item
    )
  }

  removeItem(id) {
    this.state.cartItem = this.state.cartItem.filter(item => item.id !== id)
  }

  get cartItemById() {
    return this.state.cartItem.reduce((acc, item) => {
      acc[item.id] = item
      return acc
    }, {})
  }
}
const cartStore = new CartStore()
export default cartStore