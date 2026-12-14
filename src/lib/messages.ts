// One wording style for failures, shared by server actions and the client.

/** A server action failed (e.g. the database): "Could not X. Please try again." */
export function retryMessage(action: string): string {
  return `Could not ${action}. Please try again.`;
}

/** The request never got an answer (e.g. offline): "Could not X. Check your connection…" */
export function offlineMessage(action: string): string {
  return `Could not ${action}. Check your connection and try again.`;
}
