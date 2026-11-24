# Deploy to Vercel

The website and the API are deployed as one Vercel project on one domain. `vercel.json` builds `client/` as the website and sends `/api` requests to `api/index.js`, which runs the Express app.

## 1. Create the database

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, add a database user with a strong password.
3. Under **Network Access**, allow `0.0.0.0/0`. Vercel has no fixed IP addresses on its free plan, so the database user's password is what protects the data.
4. Choose **Connect → Drivers**, copy the connection string, and add the database name `gearup` before the `?`:

   ```text
   mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/gearup?retryWrites=true&w=majority
   ```

## 2. Import the project

1. In Vercel, choose **Add New → Project** and import the GitHub repository.
2. Keep **Root Directory** as the repository root. The other build settings come from `vercel.json`.
3. Under **Environment Variables**, add:

   | Name | Value |
   | --- | --- |
   | `MONGO_URI` | the connection string from step 1 |
   | `JWT_ACCESS_SECRET` | a long random string |
   | `JWT_REFRESH_SECRET` | a different long random string |

   Generate each secret with:

   ```sh
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```

4. Choose **Deploy**, then open `https://YOUR-PROJECT.vercel.app/api/health`.

## 3. Add sample data (optional)

On your own computer, put these in `server/.env`:

```text
MONGO_URI=<the Atlas connection string>
JWT_ACCESS_SECRET=<any long random string>
JWT_REFRESH_SECRET=<another long random string>
SEED_PASSWORD=<a private password for the sample accounts>
```

Then run `npm run seed` once. The default sample password is public in the README, so **always set `SEED_PASSWORD` for an online database**. Otherwise anyone can log in as the admin.

`npm run seed -- --reset` deletes everything in the database first. Do not use it on real data.

## Use Postman with the deployed API

In the collection's **Variables**, set `baseUrl` to `https://YOUR-PROJECT.vercel.app/api` and `demoPassword` to your `SEED_PASSWORD`.

## Known limits

Vercel can run several copies of the API at once, and each copy keeps its own memory:

- Rate limits are counted per copy.
- The booking queue is per copy. The check after saving still prevents double booking, but two people booking the last unit at the same moment can both be refused.
