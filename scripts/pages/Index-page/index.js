class IndexPage {
  constructor() {
    this.item = document.createElement('div')
    this.item.classList.add('container')

    this.item.innerHTML = `
      <section class="home">
        <div class="homeHero">
          <div class="homeText">
            <h1 class="homeTitle">Bookly</h1>
            <p class="homeSubtitle">
              Интернет-магазин книг для детей и взрослых.
              Классика, романтика и фантастические миры — всё в одном месте.
            </p>
            <a href="#catalog" class="homeButton">Перейти в каталог</a>
          </div>

          <div class="homeImage">
            <img src="./images/home_book.png" alt="Books">
          </div>
        </div>

        <section class="homeFeatures">
          <div class="feature">
            <h3>Большой выбор</h3>
            <p>20+ лучших книг в популярных жанрах</p>
          </div>
          <div class="feature">
            <h3>Любимые авторы</h3>
            <p>Классика и современные бестселлеры</p>
          </div>
          <div class="feature">
            <h3>Удобная корзина</h3>
            <p>Добавляйте книги в один клик</p>
          </div>
        </section>
      </section>
    `
  }

  render() {
    return this.item
  }
}

export default IndexPage