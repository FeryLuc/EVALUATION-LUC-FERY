export default class DB {
  static setApiUrl(url) {
    this.apiUrl = url;
  }

  static async findAll() {
    const response = await fetch(this.apiUrl + 'contacts');
    return response.json();
  }
}
