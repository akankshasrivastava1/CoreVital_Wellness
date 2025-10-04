# Node MVC User Registration API

## Setup
1. Copy `.env.example` to `.env` and set `MONGO_URI` and other variables.
2. Run `npm install`.
3. Start the app with `npm run dev` (requires nodemon) or `npm start`.

## Endpoints
- `POST /api/users/register` - registers a new user. Body: `{ name, email, password }`.

## Example curl
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Akanksha","email":"akanksha@example.com","password":"secret123"}'
```
