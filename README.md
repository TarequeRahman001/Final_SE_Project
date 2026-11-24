# GearUp

A full-stack platform for renting outdoor gear. Customers find and book gear, owners list gear and handle requests, and admins manage users and categories.

To put it online, see [Deploy to Vercel](docs/DEPLOYMENT.md).

## Project requirements

| Requirement | Where to find it |
| --- | --- |
| API documentation | [Postman collection](docs/postman/GearUp.postman_collection.json) with tests and saved responses, and an [API reference](docs/API.md) |
| JWT authentication | [How it works](#authentication), [tokens.js](server/src/utils/tokens.js), [auth middleware](server/src/middleware/auth.js), [auth controller](server/src/controllers/authController.js) |
| Database design (ERD) | [docs/ERD.md](docs/ERD.md) and [docs/erd.png](docs/erd.png) |
| Frontend | [Frontend concepts](#frontend-concepts) |

## Technology

- **Frontend:** React 19, React Router 7, Context API, Tailwind CSS 4, daisyUI 5, Vite
- **Backend:** Node.js, Express 5, Zod validation
- **Database:** MongoDB with Mongoose
- **Security:** JSON Web Tokens, bcrypt, Helmet, CORS, rate limiting

## Run it

Needs Node.js 20 or newer.

```sh
npm run install:all
```

### Quick demo, no database needed

Starts the API on a temporary in-memory MongoDB with sample data. The first run downloads a MongoDB binary. Data is lost when it stops.

```sh
npm run demo       # terminal 1: API on http://localhost:5000
npm run client     # terminal 2: website on http://localhost:5173
```

### With your own MongoDB

1. Copy `server/.env.example` to `server/.env`.
2. Set `MONGO_URI` (a local MongoDB or an Atlas connection string) and two different random JWT secrets.
3. Run:

```sh
npm run seed       # once, adds sample data to an empty database
npm run server     # terminal 1
npm run client     # terminal 2
```

`npm run seed -- --reset` **deletes everything in that database** before adding the sample data.

### Demo accounts

Sample data for local use only. The password of each account is `GearUp123`.

| Role | Email |
| --- | --- |
| Admin | `admin@gearup.test` |
| Owner | `owner@gearup.test`, `owner2@gearup.test` |
| Customer | `customer@gearup.test`, `customer2@gearup.test` |

## Authentication

1. Passwords are hashed with bcrypt and never returned by the API.
2. Logging in returns an **access token** (15 minutes). The frontend keeps it in memory and sends it as `Authorization: Bearer <token>`.
3. Logging in also sets a **refresh token** (7 days) in an httpOnly cookie. The database stores only its SHA-256 hash.
4. When the access token expires, the frontend exchanges the refresh cookie for a new pair. A refresh token works once; if an old one is used again, every session of that user ends.
5. Logging out revokes the refresh token. Changing the password, changing a user's role or deactivating a user ends their sessions.
6. `protect` checks the token, and `allowRoles` limits an endpoint to certain roles.

## Frontend concepts

| Concept | Example |
| --- | --- |
| Routing, nested layouts, lazy pages | [router.jsx](client/src/router.jsx), [RootLayout](client/src/layouts/RootLayout.jsx), [DashboardLayout](client/src/layouts/DashboardLayout.jsx) |
| Protected and role-based routes | [ProtectedRoute](client/src/components/ProtectedRoute.jsx), [GuestRoute](client/src/components/GuestRoute.jsx) |
| URL and search parameters | [GearDetailsPage](client/src/pages/GearDetailsPage.jsx), [BrowsePage](client/src/pages/BrowsePage.jsx) |
| Context API | [AuthContext](client/src/context/AuthContext.jsx), [FavoritesContext](client/src/context/FavoritesContext.jsx), [ToastContext](client/src/context/ToastContext.jsx) |
| `useState`, `useEffect`, `useReducer`, `useMemo`, `useCallback`, `useRef` | the context providers |
| Custom hooks | [useFetch](client/src/hooks/useFetch.js), [useForm](client/src/hooks/useForm.js), [useDebounce](client/src/hooks/useDebounce.js) |
| Controlled forms with validation | [RegisterPage](client/src/pages/RegisterPage.jsx), [GearFormPage](client/src/pages/dashboard/GearFormPage.jsx) |
| API requests with automatic token refresh | [api.js](client/src/lib/api.js) |
| Loading, empty and error states | [ui.jsx](client/src/components/ui.jsx) |

## Use the Postman collection

1. Start the API with `npm run demo`.
2. In Postman, choose **Import** and select `docs/postman/GearUp.postman_collection.json`.
3. Run the folders from top to bottom, or choose **Run collection**. Logging in saves the tokens automatically.

Run it against the demo server or seeded data, because it logs in with the demo accounts.

## Folders

```text
api/                Vercel entry point for the API
client/             React frontend
  src/components/   reusable components
  src/context/      context providers
  src/hooks/        custom hooks
  src/layouts/      shared page layouts
  src/lib/          API client and helpers
  src/pages/        one file per page
server/             Express API
  src/config/       environment and database
  src/controllers/  request handlers
  src/middleware/   authentication, validation, errors
  src/models/       Mongoose models
  src/routes/       endpoints
  src/scripts/      sample data and demo mode
  src/validators/   Zod schemas
docs/               ERD, API reference, Postman collection
```
