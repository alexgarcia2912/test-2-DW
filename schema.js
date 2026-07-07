export const typeDefs = `#graphql
  type Developer {
    id: ID!
    name: String!
    country: String!
    videogames: [Videogame!]!
  }

  type Videogame {
    id: ID!
    title: String!
    genre: String!
    developer: Developer!
  }

  type Query {
    developers: [Developer!]!
    developer(id: ID!): Developer
    videogames: [Videogame!]!
    videogame(id: ID!): Videogame
    videogamesByGenre(genre: String!): [Videogame!]!
  }
`;
