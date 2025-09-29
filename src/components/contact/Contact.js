export default class Contact {
  constructor(data) {
    this.firstname = data.firstname;
    this.lastname = data.lastname;
    this.email = data.email;
  }

  render() {
    console.log('template Contact lancé');
  }
}
