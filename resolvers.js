import { developers, videogames } from './data.js';

export const resolvers = {
  Query: {
    developers: () => developers,
    developer: (_, { id }) => developers.find(dev => dev.id === id),
    videogames: () => videogames,
    videogame: (_, { id }) => videogames.find(game => game.id === id),
    videogamesByGenre: (_, { genre }) => videogames.filter(game => game.genre.toLowerCase() === genre.toLowerCase()),
  },
  Developer: {
    videogames: (parent) => videogames.filter(game => game.developerId === parent.id),
  },
  Videogame: {
    developer: (parent) => developers.find(dev => dev.id === parent.developerId),
  },
};
