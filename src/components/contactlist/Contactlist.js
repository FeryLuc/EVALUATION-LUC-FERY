import DB from '../../DB.js';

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
  }
}
