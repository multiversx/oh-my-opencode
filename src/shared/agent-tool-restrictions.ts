/**
 * Agent tool restrictions for session.prompt calls.
 * OpenCode SDK's session.prompt `tools` parameter expects boolean values.
 * true = tool allowed, false = tool denied.
 */

const EXPLORATION_AGENT_DENYLIST: Record<string, boolean> = {
  write: false,
  edit: false,
  task: false,
  delegate_task: false,
  call_omo_agent: false,
}

const AGENT_RESTRICTIONS: Record<string, Record<string, boolean>> = {
  "xfabric-explorer": EXPLORATION_AGENT_DENYLIST,

  "xfabric-researcher": EXPLORATION_AGENT_DENYLIST,

  "xfabric-advisor": {
    write: false,
    edit: false,
    task: false,
    delegate_task: false,
    call_omo_agent: false,
  },

  "xfabric-consultant": {
    write: false,
    edit: false,
    task: false,
    delegate_task: false,
  },

  "xfabric-reviewer": {
    write: false,
    edit: false,
    task: false,
    delegate_task: false,
  },

  "xfabric-viewer": {
    read: true,
  },

  "xfabric-worker": {
    task: false,
    delegate_task: false,
  },
}

export function getAgentToolRestrictions(agentName: string): Record<string, boolean> {
  return AGENT_RESTRICTIONS[agentName]
    ?? Object.entries(AGENT_RESTRICTIONS).find(([key]) => key.toLowerCase() === agentName.toLowerCase())?.[1]
    ?? {}
}

export function hasAgentToolRestrictions(agentName: string): boolean {
  const restrictions = AGENT_RESTRICTIONS[agentName]
    ?? Object.entries(AGENT_RESTRICTIONS).find(([key]) => key.toLowerCase() === agentName.toLowerCase())?.[1]
  return restrictions !== undefined && Object.keys(restrictions).length > 0
}
