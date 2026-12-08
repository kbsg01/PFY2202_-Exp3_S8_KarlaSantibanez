import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

// Cliente GraphQL. El endpoint lo responde MSW (Service Worker en el navegador, msw/node en Jest).
export const clienteApollo = new ApolloClient({
  link: new HttpLink({ uri: './graphql' }),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: { fetchPolicy: 'cache-first', errorPolicy: 'none' },
    query: { errorPolicy: 'none' },
  },
});
