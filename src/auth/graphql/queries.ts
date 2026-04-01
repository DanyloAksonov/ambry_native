import {gql} from '@gql';

export const ME_QUERY = gql(`
  query Me {
    me {
      id
      email
      name
      photo
    }
  }
`);
