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
  //Feature Contact Count
  getContactCount() {
    return this.contacts.length;
  }
  renderContactCount() {
    this.domEl.querySelector('.contact-count').innerText =
      this.getContactCount();
  }
  //Feature Render template
  render() {
    this.domEl.innerHTML = getTemplate();
    this.contacts.forEach((c) =>
      c.render(this.domEl.querySelector('.contact-list'))
    );
    this.renderContactCount();
  }
}
