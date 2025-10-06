import { buildSchema } from "graphql";

export default buildSchema(`
  type Book {
    id: ID!
    title: String!
    author: String!
    year: Int!
    genre: String
  }
  
  type Author {
    id: ID!
    name: String!
  }

  type Query {
    books: [Book]!
    book(id: ID!): Book
    searchBooks(term: String!): [Book]
    authors: [Author]!
    author(id: ID!): Author
  }

  input BookInput {
    title: String!
    author: String!
    year: Int!
    genre: String
  }

  input AuthorInput {
    id: ID!
    name: String!
  }

  type Mutation {
    addBook(input: BookInput!): Book!
  }
`);
