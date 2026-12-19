
export class FavoritList {
  #faveBooks = [];

  constructor() {
    const saveBook = localStorage.getItem("fave-book");

    if (!saveBook) return;

    try {
      const faveArray = JSON.parse(saveBook);
      this.#faveBooks=faveArray;
    } catch {
      this.#faveBooks = [];
    }
  }

  #save() {
    localStorage.setItem(
      "fave-book",
      JSON.stringify(this.#faveBooks)
    );
  }

  hasBook(id) {
    return this.#faveBooks.some(
      (item) => String(item.id) === String(id)
    );
  }

  addBook(book) {
    if (this.hasBook(book.id)) return;

    this.#faveBooks.push(book);
    this.#save();
  }

  removeBook(id) {
    this.#faveBooks = this.#faveBooks.filter(
      (item) => String(item.id) !== String(id)
    );

    this.#save();
  }

  getBook() {
    return this.#faveBooks.slice();
  }
}
