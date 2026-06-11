import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from '@apollo/client';
import { Platform } from 'react-native';

import { useAuthStore } from '../../store/auth.store';

const defaultGraphqlUrl =
  Platform.OS === 'android' ? 'http://10.0.2.2:3000/graphql' : 'http://localhost:3000/graphql';

const httpLink = new HttpLink({
  uri: process.env.EXPO_PUBLIC_GRAPHQL_URL ?? defaultGraphqlUrl,
});

const authLink = new ApolloLink((operation, forward) => {
  const token = useAuthStore.getState().token;

  operation.setContext(({ headers = {} }) => ({
    headers: {
      ...headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  }));

  return forward(operation);
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
