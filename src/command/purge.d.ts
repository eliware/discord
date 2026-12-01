import type { LoggerWithConfiguredLevels as Logger } from "@eliware/common/log";

export interface PurgeCommandsOptions {
  clientId?: string;
  token?: string;
  guildId?: string | null;
  log?: Logger;
}

export function purgeCommands(options?: PurgeCommandsOptions): Promise<void>;
