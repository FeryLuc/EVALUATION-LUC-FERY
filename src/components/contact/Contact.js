import getTemplate from './template.js';
import DB from '../../DB.js';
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
  //Feature UPDATE CONTACT
  async update(data) {
    if (window.Contactlist.checkEntries(data)) {
      //Modification dans le tableau
      this.firstname = data.firstname;
      this.lastname = data.lastname;
      this.email = data.email;
      //Modification dans le DOM
      this.domElt.querySelector('.firstname').innerText = this.firstname;
      this.domElt.querySelector('.lastname').innerText = this.lastname;
      this.domElt.querySelector('.email').innerText = this.email;

      this.domElt.classList.remove('isEditing');
      //Modification dans la DB
      return await DB.updateOne(this);
    }
  }

  initEvents() {
    this.domElt.querySelector('.btn-delete').addEventListener('click', () => {
      window.Contactlist.deleteOneById(this.id);
    });
    this.domElt.querySelector('.btn-edit').addEventListener('click', () => {
      this.domElt.classList.add('isEditing');
    });
    this.domElt.querySelector('.btn-check').addEventListener('click', () => {
      this.update({
        firstname: this.domElt.querySelector('.input-firstname').value,
        lastname: this.domElt.querySelector('.input-lastname').value,
        email: this.domElt.querySelector('.input-email').value,
      });
    });
  }
}
