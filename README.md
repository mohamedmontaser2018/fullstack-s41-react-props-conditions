# Session 41 – Props, if condition & Ternary If

Rebuilt from the **iNSTANT FULL-ON-SW** recording *"session-41_2026-11-22_Props & if condition & Ternary If"* (instant37 app).

## What the session covered
- Creating a `Cart.jsx` component and using it in `App.js`.
- **Props** – passing attributes (`<Cart nameee="ahmed" colorrr="black"/>`) and reading them with `props.nameee`, then **destructuring** `function Cart({ nameee, colorrr })`.
- **`children`** – content written between `<Cart>…</Cart>`, indexing `children[0]`.
- Passing values from an **array of objects** (`person[1].firstName + person[1].lastName`), then passing the whole array as one prop (`allData={person}`).
- **`allData.map(function (result) { return … })`** with a unique **`key`**.
- **if / else if / else inside map** (`result.id > 2`, "Not In Range") and the **ternary** `result.id > 2 ? (…) : (…)`.

## Project
A props playground: the `Cart` card, a `children` card, and the person list rendered three ways (map / if / ternary) – switch with the buttons.

```bash
npm install
npm run dev
```
