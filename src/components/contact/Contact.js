import getTemplate from './template.js';
export default class Contact {
  constructor(data) {
    this.firstname = data.firstname;
    this.lastname = data.lastname;
    this.email = data.email;
    this.domElt = null;
  }
  //Feature Render template
  render(el) {
    const template = document.createElement('template');
    template.innerHTML = getTemplate(this);
    this.domElt = template.content.firstElementChild;
    el.append(this.domElt);
    console.log('template Contact lancé');
  }
}
