# Localization

Store one flat JSON message map in each locale file.
The file name without `.json` is the locale name, such as `en-US`.
Set `localesDir` to change the folder.

Create `locales/en-US.json`:

```json
{
  "welcome": "Welcome!",
  "error": "An error occurred."
}
```

Each file must contain one JSON object. Each value must be a string.
Nested objects and other value types are not valid.

Call `msg(locale, key, defaultValue)` from the event context:

```js
const text = context.msg("en-US", "welcome", "Welcome");
```

The lookup uses the requested locale first. If that locale is missing, it tries `en-US`.
If the key is missing, it returns `defaultValue`.
If no `en-US` map exists, it returns `defaultValue`.
When you omit `defaultValue`, the function returns `An important error occurred.`.

`createDiscord` loads locale files into a store for that client.
Each client can use a different locale folder in the same process.
When a client shuts down, it clears only its own locale data.
When the locale folder is missing, lookups use the supplied default text.
The package logs an error and skips a locale file when its JSON or values are invalid.

## Standalone locale entrypoint

Import `setupLocales`, `clearLocales`, `locales`, and `msg` from `@eliware/discord/locales` when the app needs standalone locale access.
Pass `localesDir` to `setupLocales` to load locale files from the app.
The function returns `msg` and the names of loaded locales.
Each call clears the standalone store before it loads the selected folder.
Read the [API guide](api.md) for setup options and the returned locale names.

The standalone entrypoint uses one shared locale store for the process.
The `locales` export exposes that store, and `clearLocales` clears it.
Each `createDiscord` client has its own locale store.
Use the event context `msg` function for messages handled by a Discord client.
