import { createElement } from "../../utils/index.js"
import icons from "../../utils/icons.js"

class Footer {
  constructor() {
    this.item = document.createElement('footer')
    this.item.classList.add('footer')
    
    const container = createElement('div', 
      {className: 'footerContainer'},

      createElement(
        'div', { className: 'logo' },
        createElement('a', { href: '#' },
          createElement('img', { src: './images/logo.png' })
        )
      ),

      createElement('div', 
        {className: 'footerContacts' },
        this.contact('location', '59 Street, Newyork City, Rose Town, 05 Rive House'),
        this.contact('phone', '+123 456 7890'),
        this.contact('mail', 'info@example.com')
      )
    );

    this.item.append(container);
  }

  contact(type, text) {
    const icon = document.createElement('span');
    icon.className = 'contactIcon';
    icon.innerHTML = icons[type];

    return createElement('div', {className: 'contactItem'}, icon,
      createElement('a', {className: 'contactText'}, text)
    );
  }

  render () {
    return this.item
  }
}

export default Footer