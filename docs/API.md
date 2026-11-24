# API reference

Base URL: `http://localhost:5000/api`. Generated from the same requests as the [Postman collection](postman/GearUp.postman_collection.json), which also contains example bodies and responses.

Protected endpoints need `Authorization: Bearer <access token>`.

## Health

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/health` | public | Confirms the API is running. |

## Authentication (JWT)

Register, log in, refresh, log out. Also shows how invalid input and invalid tokens are refused.

- Access token: 15 minutes, sent as `Authorization: Bearer <token>`.
- Refresh token: 7 days, httpOnly cookie, replaced on every use, stored only as a SHA-256 hash.

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | public | Creates an account. `role` is `customer` or `owner`. |
| POST | `/auth/refresh` | public | Uses the refresh cookie to issue a new access token and a new refresh cookie. |
| GET | `/auth/me` | logged-in user | Returns the logged-in user. |
| PATCH | `/auth/me` | logged-in user | Updates name and phone. Other fields, such as role, are ignored. |
| PATCH | `/auth/password` | logged-in user | Changes the password and ends every other session. |
| POST | `/auth/logout` | public | Revokes the refresh token and clears the cookie. |
| POST | `/auth/login` | public | Checks the password, returns a short-lived **access token**, and sets the **refresh token** as an httpOnly cookie. |

## Categories

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/categories` | public | All categories, by name. |
| POST | `/categories` | admin only | Adds a category. |
| PATCH | `/categories/:id` | admin only | Renames a category. |
| DELETE | `/categories/:id` | admin only | Deletes an empty category. |

## Gear

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/gear` | public | Public catalogue. `search`, `category` (slug), `minPrice`, `maxPrice`, `sort` (`newest`, `price`, `-price`, `rating`), `page`, `limit`. |
| POST | `/gear` | owner or admin | Lists new gear. |
| GET | `/gear/:slug` | public | One item, with the dates that are already booked. |
| GET | `/gear/mine` | owner or admin | Everything the owner has listed, hidden items included. |
| PATCH | `/gear/:id` | owner or admin | Send only the fields to change. |
| DELETE | `/gear/:id` | owner or admin | Deletes gear that was never booked. |

## Bookings

The full rental flow: `pending -> approved -> active -> completed`. An owner may reject a pending booking; the renter may cancel until pickup.

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/bookings` | logged-in user | Requests a booking. The server calculates the price. Both dates are included. |
| GET | `/bookings/mine` | logged-in user | Bookings made by the user. |
| GET | `/bookings/received` | owner or admin | Bookings for the owner's gear. Admins see all. |
| GET | `/bookings/:id` | logged-in user | Visible to its renter, its owner and admins. |
| PATCH | `/bookings/:id/status` | renter or owner, depending on the step | Moves the booking to `approved`, `rejected`, `active`, `completed` or `cancelled` |

## Reviews

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/gear/:gearId/reviews` | logged-in user | Adds a review and updates the gear's rating. |
| GET | `/gear/:gearId/reviews` | public | Reviews for one item, newest first. |
| DELETE | `/reviews/:id` | logged-in user | Authors delete their own reviews; admins delete any. |

## Favorites

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/favorites/:gearId` | logged-in user | Saving the same item twice is harmless. |
| GET | `/favorites` | logged-in user | Saved gear. |
| DELETE | `/favorites/:gearId` | logged-in user | Removes a saved item. |

## Admin

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/admin/stats` | admin only | Totals for the admin dashboard. |
| GET | `/admin/users` | admin only | All accounts. |
| PATCH | `/admin/users/:id` | admin only | Changes role or status and ends the user's sessions. |

## Newsletter

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/subscribers` | public | Adds an email to the newsletter list. |
