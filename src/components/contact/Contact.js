import getTemplate from './template.js';
export default class Contact {
  constructor(data) {
    this.firstname = data.firstname;
    this.lastname = data.lastname;
    this.email = data.email;
  }

  render(el) {
    const div = document.createElement('div');
    el.append(div);
    div.outerHTML = getTemplate(this);
    console.log('template Contact lancé');
  }
}
