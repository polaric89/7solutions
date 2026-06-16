# 7Solutions Assessment

## Part 1 — Auto Delete Todo List

A three-column todo list built with **Next.js 16**, **Zustand**, and **TailwindCSS**, deployed on **Cloudflare Workers**.

**Live demo:** https://7solutions-assessment.mark-anthony-rivas89.workers.dev

### How it works

- Items start in the **List** column as clickable buttons
- Clicking a list item moves it to its type column (**Fruit** or **Vegetable**)
- A progress bar counts down 5 seconds, then the item returns to the bottom of the main list
- Clicking an item in its column returns it immediately

### Stack

- Next.js 16 (App Router, Webpack)
- Zustand 5 for state management
- TailwindCSS 4
- Deployed via `@opennextjs/cloudflare` to Cloudflare Workers

### Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

---

## Part 2 — Users API Transform (Optional)

A **Fastify** HTTP server that fetches all users from [dummyjson.com/users](https://dummyjson.com/users) and groups them by department.

Located in [`api-transform/`](./api-transform/).

### Endpoint

```
GET /users/grouped
```

### Sample response

```json
{
  "Engineering": {
    "male": 10,
    "female": 8,
    "ageRange": "22-58",
    "hair": { "Black": 4, "Brown": 6, "Blond": 3, "Red": 5 },
    "addressUser": { "EmilyJohnson": "29112" }
  }
}
```

### Stack

- Fastify 5 (HTTP framework)
- TypeScript (strict, ESM)
- Parallel page fetching with `Promise.all` for performance
- Single O(n) transform pass
- Vitest — 7 unit tests

### Run locally

```bash
cd api-transform
npm install --include=dev
npm run dev        # http://localhost:3001/users/grouped
npm test           # run unit tests
```
