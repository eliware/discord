# Migrate to version 17.0.0

Use this guide to update an app to `@eliware/discord` version 17.0.0.
If the app has not adopted changes from version 15, read the [historical migration guide](migration-v15.0.0.md) first.

## Install the package

Run this command in the app folder:

```sh
npm install @eliware/discord@17
```

## Keep the public imports

Version 17.0.0 keeps the root exports `createDiscord`, `purgeCommands`, and `splitMsg`.
It also keeps the locale exports from `@eliware/discord/locales`.

```js
import { createDiscord, purgeCommands, splitMsg } from "@eliware/discord";
import { clearLocales, locales, msg, setupLocales } from "@eliware/discord/locales";
```

## Check the runtime and credentials

Use Node.js 26 or newer with native ECMAScript modules.
Set `DISCORD_CLIENT_ID` and `DISCORD_TOKEN`, or pass `clientId` and `token` to `createDiscord`.
The package does not load `.env` files. Load them in the app before you call the package.
Read the [configuration guide](configuration.md) for environment-variable defaults and requirements.

## Check command names

Use valid Discord chat input command names.
Version 16 added support for Devanagari and Thai letters with combining marks from the same script.
Read the [command guide](commands.md) for the full name rules.

## Check shutdown and locale stores

Call and await `client.shutdown()` when the app stops a Discord client.
Each client owns its locale store. The standalone locale entrypoint uses one store for the process.
Read the [lifecycle guide](lifecycle.md) and [localization guide](localization.md) for details.
