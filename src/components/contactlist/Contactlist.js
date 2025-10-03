import DB from '../../DB.js';
import Contact from '../contact/Contact.js';
import getTemplate from './template.js';
export default class Contactlist {
  constructor(data) {
    this.domEl = document.querySelector(data.el);
    this.form = null;
    this.contactList = null;
    this.contacts = [];
    DB.setApiUrl(data.url);
    this.loadContacts();
  }
  async loadContacts() {
    const contacts = await DB.findAll();
    this.contacts = contacts.map((c) => new Contact(c));
    this.render();
  }
  //Feature Render template
  render() {
    this.domEl.innerHTML = getTemplate();
    this.form = this.domEl.querySelector('aside');
    this.contactList = this.domEl.querySelector('.contact-list');
    this.contacts.forEach((c) => c.render(this.contactList));
    this.renderContactCount();
    this.initEvents();
  }

  //Feature Contact Count
  getContactCount() {
    return this.contacts.length;
  }
  renderContactCount() {
    this.domEl.querySelector('.contact-count').innerText =
      this.getContactCount();
  }

  //Utilitaires
  resetForm() {
    this.form.querySelector('.formFirstname').value = '';
    this.form.querySelector('.formLastname').value = '';
    this.form.querySelector('.formEmail').value = '';
  }
  checkEntries(data) {
    if (!data.firstname || !data.lastname || !data.email) {
      alert('All fields are required');
      return;
    }
    return true;
  }

  //Feature ADD CONTACT
  async addContact(data) {
    if (this.checkEntries(data)) {
      //Ajout DB
      const contact = await DB.create(data);
      //Création d'un new Contact
      const newContact = new Contact(contact);
      //Ajout dans le taleau
      this.contacts.push(newContact);
      //Ajout dans le DOM
      newContact.render(this.contactList);
      //Render cu compteur
      this.renderContactCount();
    }
  }

  //Feature DELETE CONTACT
  async deleteOneById(id) {
    //suppr de la DB
    const resp = await DB.deleteOneById(id);
    //suppr du tableau
    this.contacts.splice(
      this.contacts.findIndex((c) => c.id == id),
      1
    );
    //suppr du dom
    this.domEl.querySelector(`[data-id="${id}"]`).remove();
    //Render du compteur
    this.renderContactCount();
  }
  //Feature BONUS - TRI
  sortContactsByField(field) {
    if (field.classList.contains('sortFirstname')) {
      this.contacts.sort((a, b) => a.firstname.localeCompare(b.firstname));
    } else if (field.classList.contains('sortLastname')) {
      this.contacts.sort((a, b) => a.lastname.localeCompare(b.lastname));
    } else if (field.classList.contains('sortEmail')) {
      this.contacts.sort((a, b) => a.email.localeCompare(b.email));
    }
    this.render();
  }
  initEvents() {
    this.domEl.querySelector('.addCta').addEventListener('click', (e) => {
      this.addContact({
        firstname: this.form.querySelector('.formFirstname').value,
        lastname: this.form.querySelector('.formLastname').value,
        email: this.form.querySelector('.formEmail').value,
      });
      this.resetForm();
    });
    this.domEl.querySelector('thead').addEventListener('click', (e) => {
      this.sortContactsByField(e.target);
    });
  }
}
