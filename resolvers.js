import { books as allBooks, authors as allAuthors } from "./data.js";

export default {
  // queries
  books: () => allBooks,
  book: ({ id }) => allBooks.find(book => book.id === id),
  searchBooks: ({ term }) => allBooks.filter(book => {
    const normalizedTerm = term.toLowerCase();
    const found = book.title.toLowerCase().includes(normalizedTerm) || book.author.toLowerCase().includes(normalizedTerm);
    return found;
  }),
  authors: () => allAuthors,
  author: ({ id }) => allAuthors.find(author => author.id === id),

  // resolvers
  addBook: ({ input }) => {
    const newBook = {
      id: String(allBooks.length + 1),
      ...input
    }
    allBooks.push(newBook);
    return newBook;
  }
}
