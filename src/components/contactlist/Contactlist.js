import DB from '../../DB.js';
import Contact from '../contact/Contact.js';
import getTemplate from './template.js';
export default class Contactlist {
  constructor(data) {
    this.domEl = document.querySelector(data.el);
    this.contacts = [];
    DB.setApiUrl(data.url);
    this.loadContacts();
  }
  async loadContacts() {
    const contacts = await DB.findAll();
    this.contacts = contacts.map((c) => new Contact(c));
    this.render();
  }
  render() {
    this.domEl.innerHTML = getTemplate();
    this.contacts.forEach((c) =>
      c.render(this.domEl.querySelector('.contact-list'))
    );
    console.log('template Contactlist lancé');
  }
}
