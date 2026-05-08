# Zustand Lab

A working React + Vite project that demonstrates important Zustand concepts and real-world usage patterns.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## What this project covers

1. Basic store with `create()`
2. Selectors for optimized subscriptions
3. `set()` object updates and callback updates
4. `get()` inside actions
5. Async actions
6. Optimistic update and rollback
7. Persist middleware with localStorage
8. Devtools middleware with named actions
9. Immer middleware
10. `subscribeWithSelector` middleware
11. Slices pattern for large stores
12. Vanilla store using `createStore()`
13. React binding for vanilla store using `useStore()`
14. Global UI state pattern for notifications/toasts
15. Subscribing outside React rendering
16. Reset store pattern
17. Derived values/selectors
18. Store organization by feature files

## Main files

```txt
src/stores/counterStore.js
src/stores/themeStore.js
src/stores/todoStore.js
src/stores/userStore.js
src/stores/sliceStore.js
src/stores/cartVanillaStore.js
src/stores/notificationStore.js
src/hooks/useCartStore.js
src/components/*.jsx
```

## Notes

- Open browser devtools console to see subscription logs.
- Install Redux DevTools browser extension to inspect the todo store actions.
- Try adding a todo containing the word `fail` to see optimistic rollback.
- Refresh the page after changing theme/todos to see persisted state.
