import getTemplate from './template.js';
export default class Contact {
  constructor(data) {
    this.firstname = data.firstname;
    this.lastname = data.lastname;
    this.email = data.email;
  }

  render(el) {
    const div = document.createElement('div');
    div.innerHTML = getTemplate(this);
    el.append(div);
    console.log('template Contact lancé');
  }
}
