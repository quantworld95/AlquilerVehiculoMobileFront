import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { Platform } from 'react-native';

const defaultAuthGraphqlUrl =
  Platform.OS === 'android' ? 'http://10.0.2.2:8084/graphql' : 'http://localhost:8084/graphql';

export const authApolloClient = new ApolloClient({
  link: new HttpLink({
    uri: process.env.EXPO_PUBLIC_AUTH_GRAPHQL_URL ?? defaultAuthGraphqlUrl,
  }),
  cache: new InMemoryCache(),
});
