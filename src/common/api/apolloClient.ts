import {ApolloClient, InMemoryCache, createHttpLink} from '@apollo/client/core';
import {setContext} from '@apollo/client/link/context';
import {GRAPHQL_URL} from '@env';
import {tokenStorage} from './tokenStorage';

const httpLink = createHttpLink({
  uri: GRAPHQL_URL,
});

const authLink = setContext(async (_, {headers}) => {
  const token = await tokenStorage.get();
  return {
    headers: {
      ...headers,
      ...(token ? {authorization: `Bearer ${token}`} : {}),
    },
  };
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
