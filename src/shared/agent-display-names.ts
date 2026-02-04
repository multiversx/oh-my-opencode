/**
 * Agent config keys to display names mapping.
 * Config keys are lowercase (e.g., "xfabric-orchestrator", "xfabric-executor").
 * Display names include suffixes for UI/logs (e.g., "xFabric Orchestrator (Ultraworker)").
 */
export const AGENT_DISPLAY_NAMES: Record<string, string> = {
  "xfabric-orchestrator": "xFabric Orchestrator (Ultraworker)",
  "xfabric-executor": "xFabric Executor (Plan Execution)",
  "xfabric-planner": "xFabric Planner (Plan Builder)",
  "xfabric-worker": "xFabric Worker",
  "xfabric-consultant": "xFabric Consultant",
  "xfabric-reviewer": "xFabric Reviewer",
  "xfabric-advisor": "xFabric Advisor",
  "xfabric-researcher": "xFabric Researcher",
  "xfabric-explorer": "xFabric Explorer",
  "xfabric-viewer": "xFabric Viewer",
  "xfabric-builder": "xFabric Builder",
}

/**
 * Get display name for an agent config key.
 * Uses case-insensitive lookup for backward compatibility.
 * Returns original key if not found.
 */
export function getAgentDisplayName(configKey: string): string {
  // Try exact match first
  const exactMatch = AGENT_DISPLAY_NAMES[configKey]
  if (exactMatch !== undefined) return exactMatch
  
  // Fall back to case-insensitive search
  const lowerKey = configKey.toLowerCase()
  for (const [k, v] of Object.entries(AGENT_DISPLAY_NAMES)) {
    if (k.toLowerCase() === lowerKey) return v
  }
  
  // Unknown agent: return original key
  return configKey
}