class ProductStore {
  state = {
    productItems: []
  }

  subscribers = []

  subscribe(fn) {
    this.subscribers.push(fn)
  }

  notify() {
    this.subscribers.forEach(fn => fn())
  }

  get productById() {
    return this.state.productItems.reduce((acc, item) => {
      acc[item.id] = item
      return acc
    }, {})
  }

  saveToStorage() {
    localStorage.setItem('products', JSON.stringify(this.state.productItems))
  }

  loadFromStorage() {
    const data = JSON.parse(localStorage.getItem('products') || '[]')
    if (data.length) {
      this.state.productItems = data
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
    this.setCookie('products', this.state.productItems)
  }

  loadFromCookie() {
    const data = this.getCookie('products')
    if (data.length) {
      this.state.productItems = data
      return true
    }
    return false
  }

  findAll() {
    if (this.loadFromStorage()) {
      this.notify()
      return
    }

    if (this.loadFromCookie()) {
      this.saveToStorage() 
      this.notify()
      return
    }

    this.state.productItems = [
      {
        id: 1,
        title: "Маленький принц",
        price: 25,
        category: "детские",
        image: "./images/book_1.png",
        description:
          "Трогательная история о дружбе, любви и ответственности, рассказанная через путешествия маленького мальчика по разным планетам.",
        rating: { rate: 4.9, count: 1240 }
      },
      {
        id: 2,
        title: "Винни-Пух",
        price: 15,
        category: "детские",
        image: "./images/book_2.jpg",
        description:
          "Добрые и веселые истории о медвежонке Винни и его друзьях в Стоакровом лесу.",
        rating: { rate: 4.8, count: 980 }
      },
      {
        id: 3,
        title: "Алиса в Стране чудес",
        price: 16,
        category: "детские",
        image: "./images/book_3.png",
        description:
          "Фантастическое путешествие девочки Алисы в мир абсурда, загадок и невероятных персонажей.",
        rating: { rate: 4.7, count: 860 }
      },
      {
        id: 4,
        title: "Питер Пэн",
        price: 15,
        category: "детские",
        image: "./images/book_4.png",
        description:
          "История о мальчике, который не хотел взрослеть, и его приключениях в Нетландии.",
        rating: { rate: 4.6, count: 740 }
      },
      {
        id: 5,
        title: "Чарли и шоколадная фабрика",
        price: 19,
        category: "детские",
        image: "./images/book_5.png",
        description:
          "Удивительное приключение мальчика Чарли на самой загадочной шоколадной фабрике.",
        rating: { rate: 4.8, count: 910 }
      },
      {
        id: 6,
        title: "Преступление и наказание",
        price: 9,
        category: "классика",
        image: "./images/book_6.png",
        description:
          "Психологический роман Фёдора Достоевского о морали, вине и искуплении.",
        rating: { rate: 4.9, count: 1500 }
      },
      {
        id: 7,
        title: "Война и мир",
        price: 16,
        category: "классика",
        image: "./images/book_7.png",
        description:
          "Эпопея Льва Толстого о судьбах людей на фоне исторических событий.",
        rating: { rate: 4.8, count: 1320 }
      },
      {
        id: 8,
        title: "Анна Каренина",
        price: 8,
        category: "классика",
        image: "./images/book_8.png",
        description:
          "Трагическая история любви, общества и человеческих страстей.",
        rating: { rate: 4.7, count: 1100 }
      },
      {
        id: 9,
        title: "Отцы и дети",
        price: 8,
        category: "классика",
        image: "./images/book_9.png",
        description:
          "Роман Ивана Тургенева о конфликте поколений и поиске жизненных ценностей.",
        rating: { rate: 4.6, count: 890 }
      },
      {
        id: 10,
        title: "Евгений Онегин",
        price: 8,
        category: "классика",
        image: "./images/book_10.png",
        description:
          "Роман в стихах Александра Пушкина о любви, судьбе и светском обществе.",
        rating: { rate: 4.8, count: 1040 }
      },
      {
        id: 11,
        title: "Крылья",
        price: 11,
        category: "романтика",
        image: "./images/book_11.png",
        description:
          "Семнадцатилетняя Лика Вернер после покушения на ее жизнь обнаруживает, что в состоянии стресса может ненадолго перемещаться в тела других людей. Лика уверена, что сходит с ума, пока не встречает человека, который подозрительно хорошо осведомлен о такого рода «симптомах».",
        rating: { rate: 4.9, count: 1300 }
      },
      {
        id: 12,
        title: "Джейн Эйр",
        price: 12,
        category: "романтика",
        image: "./images/book_12.png",
        description:
          "История сильной женщины, которая ищет любовь и независимость.",
        rating: { rate: 4.8, count: 980 }
      },
      {
        id: 13,
        title: "До встречи с тобой",
        price: 33,
        category: "романтика",
        image: "./images/book_13.png",
        description:
          "Современный роман о выборе, чувствах и принятии сложных решений.",
        rating: { rate: 4.7, count: 760 }
      },
      {
        id: 14,
        title: "Дневник памяти",
        price: 4,
        category: "романтика",
        image: "./images/book_14.png",
        description:
          "Это – не «любовный роман», а роман о любви. О любви обычных мужчины и женщины – таких, как мы…",
        rating: { rate: 4.6, count: 690 }
      },
      {
        id: 15,
        title: "P.S. Я люблю тебя",
        price: 19,
        category: "романтика",
        image: "./images/book_15.png",
        description:
          "Холли и Джерри не расставались с юности и были счастливой парой в браке. Они читали мысли друг друга, их невозможно было представить себе по-одиночке. Но судьба все-таки разлучила их",
        rating: { rate: 4.7, count: 720 }
      },
      {
        id: 16,
        title: "Гарри Поттер и философский камень",
        price: 30,
        category: "фэнтези",
        image: "./images/book_16.png",
        description:
          "Гарри Поттер и философский камень —первая книга в серии романов Дж. Роулинг о юном волшебнике Гарри Поттере. В одиннадцать лет Гарри узнает, что он не обычный мальчик, а волшебник..",
        rating: { rate: 5.0, count: 2000 }
      },
      {
        id: 17,
        title: "Властелин колец: Братство кольца",
        price: 30,
        category: "фэнтези",
        image: "./images/book_17.png",
        description:
          "Эпическая красота повествования, вечная тема борьбы Добра и Зла, большой подвиг маленького героя и, самое главное, — тот фантастический и вместе с тем удивительно реальный мир, в котором хочется остаться навсегда.",
        rating: { rate: 4.9, count: 1800 }
      },
      {
        id: 18,
        title: "Хоббит",
        price: 20,
        category: "фэнтези",
        image: "./images/book_18.png",
        description:
          "Приключенческая история Бильбо Бэггинса и его неожиданного путешествия.",
        rating: { rate: 4.8, count: 1400 }
      },
      {
        id: 19,
        title: "Хроники Нарнии",
        price: 25,
        category: "фэнтези",
        image: "./images/book_19.png",
        description:
          "Приключения детей в удивительной стране Нарнии, где правит чудесный лев Аслан, грозный и в то же время бесконечно добрый.",
        rating: { rate: 4.7, count: 1200 }
      },
      {
        id: 20,
        title: "Жажда",
        price: 9,
        category: "фэнтези",
        image: "./images/book_20.png",
        description:
          " Загадочная школа Кэтмир на Аляске, кланы учеников, борющиеся за власть, и парень, скрывающий страшный секрет, — Грейс придется оставить свою старую жизнь, чтобы столкнуться с новой. Но что, если судьба не просто так привела ее в Кэтмир и она не простоя девочка с юга? ",
        rating: { rate: 4.9, count: 1600 }
      }
    ]

    this.saveToStorage()
    this.saveToCookie()
    this.notify()
  }
}
export default new ProductStore()
