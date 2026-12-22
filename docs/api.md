# API

Import the public functions from the package root:

```js
import { createDiscord, purgeCommands, splitMsg } from "@eliware/discord";
```

The package exports TypeScript declarations from the package root. The root does not expose internal setup hooks.
Use the locale entrypoint for standalone locale setup:

```js
import { clearLocales, locales, msg, setupLocales } from "@eliware/discord/locales";
```

The locale entrypoint exports `setupLocales`, `clearLocales`, `locales`, and `msg`.
Read the [localization guide](localization.md) for its shared store behavior.

## Standalone locale API

Call `setupLocales(options)` to load locale files into the standalone store. The function returns `msg` and `loadedLocales`.

| Option       | Default                      | Purpose                                     |
| ------------ | ---------------------------- | ------------------------------------------- |
| `localesDir` | Package `src/locales` folder | Read locale JSON files from this folder.    |
| `log`        | `@eliware/common/log` logger | Log locale file read and validation errors. |
| `fsLib`      | Node.js `fs` functions       | Replace synchronous file methods in tests.  |

Pass `localesDir` to load locale files from your app. The package does not include locale files.

For tests, supply `readdirSync` and `readFileSync` methods in `fsLib`.
Add `existsSync` to check a folder before the package reads its files.

Each `setupLocales` call replaces all standalone locale entries before it loads the selected files.
The function returns successfully loaded locale names in `loadedLocales`.
The returned `msg` function accepts a locale, key, optional default text, and optional logger.
Use `@eliware/common/log` when you omit the logger.
Call `clearLocales()` to remove all standalone locale entries.

## `createDiscord(options)`

Create a Discord.js client, load app files, send command definitions, and log in.
The function returns a client with a `shutdown()` method.
It returns `null` when `enabled` is `false`.

| Option                  | Default                            | Purpose                                                   |
| ----------------------- | ---------------------------------- | --------------------------------------------------------- |
| `enabled`               | `true`                             | Set `false` to skip Discord setup and return `null`.      |
| `clientId`              | `DISCORD_CLIENT_ID`                | Set the Discord application ID.                           |
| `token`                 | `DISCORD_TOKEN`                    | Set the bot token.                                        |
| `log`                   | `@eliware/common/log` logger       | Set a logger with a `child()` method.                     |
| `rootDir`               | `process.cwd()`                    | Set the app root folder.                                  |
| `commandsDir`           | `rootDir/commands`                 | Set the command folder.                                   |
| `eventsDir`             | `rootDir/events`                   | Set the event folder.                                     |
| `localesDir`            | `rootDir/locales`                  | Set the locale folder.                                    |
| `intents`               | All disabled                       | Enable the required Discord gateway intents.              |
| `partials`              | Message, Channel, Reaction enabled | Enable incomplete Discord data objects.                   |
| `context`               | `{}`                               | Pass app values to event and command handlers.            |
| `clientOptions`         | `{}`                               | Pass other Discord.js client options.                     |
| `signals`               | `false`                            | Add library signal handlers for Discord-only cleanup.     |
| `signalOptions`         | `{}`                               | Pass options to `@eliware/common/signals`.                |
| `processHandlers`       | `false`                            | Add process error handlers from `@eliware/common/errors`. |
| `processHandlerOptions` | `{}`                               | Pass options to `@eliware/common/errors`.                 |

Set `clientId` and `token` in the options or process environment.
Set `clientId` to the Discord application ID.
The package does not read `.env` files.
When Discord is enabled, both credentials are required.
Read [configuration](configuration.md) for valid intent and data object names.

## `client.shutdown()`

Call and await this method to stop a client created by `createDiscord`.
It removes event listeners, clears that client's locales, removes optional handlers, and destroys the client.
Repeated calls share one promise and run cleanup once.

## `purgeCommands(options)`

Delete registered commands for an application.
Pass `clientId` and `token`, or set `DISCORD_CLIENT_ID` and `DISCORD_TOKEN`.
Set `guildId` or `DISCORD_GUILD_ID` to delete commands for one guild.
The package uses the guild command route when it has a guild ID.
When no guild ID is set, the package uses the global application command route.

The function does not run automatically.
The promise rejects when credentials are missing or the Discord request fails.
When credentials are missing, the function logs an error before it rejects.

```js
await purgeCommands({ clientId, token, guildId });
```

## `splitMsg(message, maxLength)`

Split a string into trimmed chunks with a default limit of 2,000 characters.
It uses the final newline before the limit, or the final period when no newline exists, and trims whitespace from each chunk. A period stays with the preceding chunk.
It splits at the limit when the selected separator is the first character.
Blank input returns an empty array.
It throws a `TypeError` for non-string input and a `RangeError` for an invalid limit.

## Types

The root entrypoint exports `CreateDiscordOptions`, `DiscordClient`, `EventHandlerContext`,
`CommandDefinition`, `CommandHandler`, and `PurgeCommandsOptions`.
Import these types from `@eliware/discord` in TypeScript files.

The locale entrypoint exports `SetupLocalesOptions`, `SetupLocalesResult`, and `Locales`.
Import these types from `@eliware/discord/locales`.

```ts
import type { CreateDiscordOptions } from "@eliware/discord";
import type { SetupLocalesOptions } from "@eliware/discord/locales";
```
