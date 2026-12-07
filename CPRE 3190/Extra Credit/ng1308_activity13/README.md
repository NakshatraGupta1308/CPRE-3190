# Activity 13 - Request Methods GET, POST, PUT, DELETE (Express + MySQL)

Author: Nakshatra Gupta
ISU Netid: ng1308@iastate.edu
Date: Dec 03, 2026

## Structure
- `backend/` - Express + MySQL API (port 8081, database `secoms319`, table `fakestore_catalog`)
  - `db.js` - MySQL connection pool (`mysql2/promise`)
  - `index.js` - the five routes
  - `secoms319_fakestore_catalog.sql` - creates the database and table and loads the FakeStore products (product 19 is left out so it can be added with POST)
- `frontend/` - React (Vite) app; `src/App.jsx` calls every method with `fetch`
- `Activity13_FakeStore_MySQL.postman_collection.json` - Postman requests for all methods

## Run
1. Start the MySQL server and run `backend/secoms319_fakestore_catalog.sql`
   (MySQL Workbench: File > Open SQL Script > Execute, or `mysql -u root -p < secoms319_fakestore_catalog.sql`).
2. Put your MySQL root password in `backend/db.js` (or set `MYSQL_PASSWORD`).
3. Backend:
   ```
   cd backend
   npm install
   npm run dev     # nodemon index.js -> http://localhost:8081
   ```
4. Frontend:
   ```
   cd frontend
   npm install
   npm run dev     # http://localhost:5173
   ```

## Endpoints
| Method | URL           | Description                                          |
|--------|---------------|------------------------------------------------------|
| GET    | /catalog      | Read all products (test in the browser)              |
| GET    | /catalog/:id  | Read one product (test in the browser)               |
| POST   | /catalog      | Add a product: id, title, price, description, category, image, rating |
| PUT    | /catalog/:id  | Update attributes, e.g. `{ "price": 5.15 }` (fields left out keep their value) |
| DELETE | /catalog/:id  | Remove a product by id                               |

Errors: 400 empty POST body, 404 table missing, 409 product already exists (POST) or does not exist (PUT/DELETE), 500 database error.
