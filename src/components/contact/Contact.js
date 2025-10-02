import getTemplate from './template.js';
export default class Contact {
  constructor(data) {
    this.id = data.id;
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
    this.initEvents();
    el.append(this.domElt);
  }

  initEvents() {
    this.domElt.querySelector('.btn-delete').addEventListener('click', () => {
      window.Contactlist.deleteOneById(this.id);
    });
  }
}
