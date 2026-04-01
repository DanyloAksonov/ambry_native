import type {MeQuery} from '@gql/graphql';

export interface GoogleAuthUser {
  id: string;
  email: string;
  name: string | null;
  photo: string | null;
}

export type AuthenticatedUser = MeQuery['me'];
