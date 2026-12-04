# Configuration

Pass an options object to `createDiscord`. Set `clientId` and `token`, or set their environment values.
An option value overrides its environment value.

Set `enabled: false` when Discord is optional for the app. The function returns `null` without
checking credentials, creating a client, loading app files, or adding handlers. Discord is enabled
by default. When Discord is enabled, the function requires both credentials.

## Credentials

Set `DISCORD_CLIENT_ID` to the Discord application ID. Set `DISCORD_TOKEN` to the bot token.
Pass `clientId` or `token` to replace an environment value. Do not commit credentials.

Set `DISCORD_GUILD_ID` or pass `guildId` to select one guild for `purgeCommands`.
The package uses the guild command route when it has a guild ID.
When no guild ID is set, the package uses the global application command route.
The package reads these variables from the process environment. It does not load `.env` files.

| Environment variable | Default                                   | Required                                             | Placeholder value  |
| -------------------- | ----------------------------------------- | ---------------------------------------------------- | ------------------ |
| `DISCORD_CLIENT_ID`  | Not set                                   | Yes, when Discord is enabled or `purgeCommands` runs | `<application-id>` |
| `DISCORD_TOKEN`      | Not set                                   | Yes, when Discord is enabled or `purgeCommands` runs | `<bot-token>`      |
| `DISCORD_GUILD_ID`   | Not set, so commands use the global route | No                                                   | `<guild-id>`       |

## Folders

Set `rootDir` to the app root. It defaults to the current working directory.
By default, the package reads `rootDir/commands`, `rootDir/events`, and `rootDir/locales`.
Set `commandsDir`, `eventsDir`, or `localesDir` to use a different folder.

## Client options

Set `intents` to an object of Discord gateway intent names and Boolean values.
All intents default to `false`. Enable only the intents required by the app.
The package accepts these names:

```text
Guilds, GuildMembers, GuildModeration, GuildExpressions, GuildIntegrations,
GuildWebhooks, GuildInvites, GuildVoiceStates, GuildPresences, GuildMessages,
GuildMessageReactions, GuildMessageTyping, DirectMessages,
DirectMessageReactions, DirectMessageTyping, MessageContent,
GuildScheduledEvents, AutoModerationConfiguration, AutoModerationExecution,
GuildMessagePolls, DirectMessagePolls
```

Discord may require portal approval for privileged intents.

Set `partials` to an object of Discord data names and Boolean values.
The package accepts `Message`, `Channel`, `Reaction`, `GuildMember`, `User`,
`ThreadMember`, and `GuildScheduledEvent`.
`Message`, `Channel`, and `Reaction` default to `true`. Other partials default to `false`.

Set `clientOptions` to supported Discord.js options.
The package applies these values after it sets intents and partials.
Use this option to replace generated client option values.

Set `context` to a plain object for app values passed to each event handler.
The package adds `client`, `log`, and `msg` to handler context.
It adds `commandHandlers` to `interactionCreate` context.
Do not set these reserved keys in `context`.

## Logger

The package uses the default `@eliware/common/log` logger when `log` is not set.
If you pass `log`, provide a logger with a `child()` method that returns a logger.

## Optional handlers

Set `signals: true` to add shutdown signal handlers. Set `processHandlers: true` to add process error handlers.
Both options default to `false`. The package removes these handlers during client shutdown.

Set `signalOptions` or `processHandlerOptions` to pass options to the matching Eliware package.
The Discord package supplies its logger and controls signal exit behavior.

## App setup

Keep command, event, and locale files in the app. Use the documented folders and file formats.
The package does not expose internal setup functions as consumer options.
