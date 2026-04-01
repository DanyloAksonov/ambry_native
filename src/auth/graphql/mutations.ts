import {gql} from '@gql';

export const GOOGLE_AUTH_MUTATION = gql(`
  mutation GoogleAuth($input: GoogleAuthInput!) {
    googleAuth(input: $input) {
      accessToken
      user {
        id
        email
        name
        photo
      }
    }
  }
`);
