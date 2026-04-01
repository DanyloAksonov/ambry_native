# ambry

React Native 0.84.1 project with TypeScript. Mobile client for a home inventory management app — users print QR codes for physical containers (drawers, boxes, etc.), scan them to see contents, track expiration dates, and generate shopping lists.

## Setup

```bash
npm install
cd ios && pod install   # iOS only
```

## Running

```bash
npx react-native start          # start Metro bundler
npx react-native run-android    # run on Android
npx react-native run-ios        # run on iOS
```

## Testing

```bash
npm test
```

## Stack

- React Native 0.84.1
- TypeScript (strict mode)
- Jest
- React Navigation v7 — routing
- Apollo Client 4 — GraphQL API layer
- @react-native-async-storage/async-storage — JWT token persistence
- @react-native-google-signin/google-signin — Google Sign-In SDK
- react-native-dotenv — env vars via `@env`
- react-i18next + i18next — internationalisation

## Architecture

### Modules

Source code lives in `src/` and is organised into modules. Each module represents an entity (business or technical) and typically contains: `components/`, `screens/`, `types/`, `hooks/`, `services/`, `graphql/`.

Current modules:

- **auth** — Google Sign-In flow, AuthContext, AuthProvider, GraphQL mutations/queries
- **user** — user entity types
- **common** — shared components, utils, Apollo client, token storage
- **navigation** — app/auth/main navigators
- **i18n** — i18next setup, locale files, TypeScript augmentation

### Path aliases (babel.config.js + tsconfig.json)

| Alias | Points to |
|---|---|
| `@auth` | `src/auth` |
| `@user` | `src/user` |
| `@common` | `src/common` |
| `@navigation` | `src/navigation` |
| `@gql` | `src/gql` (generated — do not edit) |

### GraphQL

Apollo Client 4 is set up in `src/common/api/apolloClient.ts`. It uses `setContext` to attach `Authorization: Bearer <token>` from AsyncStorage on every request.

GraphQL documents live in `src/auth/graphql/`. Types are **auto-generated** — never write them by hand.

```bash
npm run codegen   # regenerate src/gql/ from ../ambry_backend/src/schema.gql
```

Re-run codegen whenever the backend schema changes. `src/gql/` is gitignored.

### i18n

Natural language keys — the English text is both the key and the default value. Other locales map the same key to a translated string.

```tsx
const { t } = useTranslation();
t('Welcome to Ambry')
```

```bash
npm run i18n:extract  # scan src/ for t() calls, update src/i18n/locales/en.json
```

`t()` is fully type-safe — TypeScript derives valid keys from `en.json` via module augmentation in `src/i18n/types/i18n.d.ts`.

To add a new language:
1. Add locale code to `locales` array in `i18next-parser.config.js`
2. Add the locale resource in `src/i18n/i18n.ts`
3. Run `npm run i18n:extract` — new locale file is generated with empty values

### Auth flow

1. `GoogleSignin.signIn()` → returns `idToken`
2. `googleAuth` GraphQL mutation → backend validates token, returns `{ accessToken, user }`
3. `accessToken` stored in AsyncStorage via `tokenStorage`
4. On app restart, `me` query restores the session using the stored token

### Key type decisions

- `GoogleAuthUser` — raw fields from Google Sign-In SDK (id, email, name, photo)
- `AuthenticatedUser` — derived from `MeQuery['me']` (generated type), represents the backend user shape

## Environment Variables

| Variable | Description |
|---|---|
| `GOOGLE_WEB_CLIENT_ID` | Google OAuth web client ID |
| `GOOGLE_IOS_CLIENT_ID` | Google OAuth iOS client ID |
| `GRAPHQL_URL` | Backend GraphQL endpoint (e.g. `http://localhost:3000/graphql`) |

## Domain model

The backend is a separate NestJS repo. These are the core entities shared across both apps:

| Entity | Key fields |
|---|---|
| User | id, email, name, photo |
| UserIdentity | id, provider, providerId, userId — federated identity linking User to OAuth providers |
| Container | id, name, qrCode, userId — physical storage unit with a printed QR code |
| Product | id, name, category, defaultUnit — canonical product definition |
| Item | id, productId, containerId, quantity, unit, expirationDate — physical instance of a product in a container |

### Entity rules

- One Item belongs to exactly one Container (two bags of flour in different containers = two separate Item records)
- Items of the same product in different containers both reference the same Product, enabling total-across-containers aggregation
- Shopping list in v1 is a derived query (low quantity + expiring soon), not a separate entity

## Future plans

- **Shopping list entity** — promoted to a first-class entity when sharing lists or purchase tracking is needed
- **AI integration** — natural language queries over inventory ("what can I cook with what I have?", "what's about to expire?") using the structured inventory data as model context
- **Lambda migration** — NestJS backend can be migrated to AWS Lambda via serverless-express adapter if load demands it
