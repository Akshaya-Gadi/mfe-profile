# mfe-profile

Profile micro-frontend module. Consumed by `host-app` via:

```bash
npm install github:your-org/mfe-profile
```

## Standalone development

```bash
npm install
npm run dev      # http://localhost:5103
```

## Public API

```js
import Profile from 'mfe-profile';
```

| Prop      | Type                                         | Description                       |
| --------- | -------------------------------------------- | --------------------------------- |
| `user`    | `{ name, email, role }`                      | Initial form values.              |
| `onSave`  | `(user) => void`                             | Callback when the user saves.     |
