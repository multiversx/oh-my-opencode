export const ALLOWED_AGENTS = ["xfabric-explorer", "xfabric-researcher"] as const

export const CALL_OMO_AGENT_DESCRIPTION = `Spawn xfabric-explorer/xfabric-researcher agent. run_in_background REQUIRED (true=async with task_id, false=sync).

Available: {agents}

Pass \`session_id=<id>\` to continue previous agent with full context. Prompts MUST be in English. Use \`background_output\` for async results.`
