# AGENTS KNOWLEDGE BASE

## OVERVIEW

11 AI agents for multi-model orchestration. Each agent has factory function + metadata + fallback chains.

**Primary Agents** (respect UI model selection):
- xFabric Orchestrator, xFabric Executor, xFabric Planner

**Subagents** (use own fallback chains):
- xFabric Builder, xFabric Advisor, xFabric Researcher, xFabric Explorer, xFabric Viewer, xFabric Consultant, xFabric Reviewer, xFabric Worker

## STRUCTURE
```
agents/
├── atlas.ts                    # xFabric Executor - Master Orchestrator (holds todo list)
├── sisyphus.ts                 # xFabric Orchestrator - Main prompt (SF Bay Area engineer identity)
├── hephaestus.ts               # xFabric Builder - Autonomous Deep Worker (GPT 5.2 Codex, "The Legitimate Craftsman")
├── sisyphus-junior.ts          # xFabric Worker - Delegated task executor (category-spawned)
├── oracle.ts                   # xFabric Advisor - Strategic advisor (GPT-5.2)
├── librarian.ts                # xFabric Researcher - Multi-repo research (GitHub CLI, Context7)
├── explore.ts                  # xFabric Explorer - Fast contextual grep (Grok Code Fast)
├── multimodal-looker.ts        # xFabric Viewer - Media analyzer (Gemini 3 Flash)
├── prometheus-prompt.ts        # xFabric Planner - Planning (Interview/Consultant mode, 1283 lines)
├── metis.ts                    # xFabric Consultant - Pre-planning analysis (Gap detection)
├── momus.ts                    # xFabric Reviewer - Plan reviewer (Ruthless fault-finding)
├── dynamic-agent-prompt-builder.ts  # Dynamic prompt generation
├── types.ts                    # AgentModelConfig, AgentPromptMetadata
├── utils.ts                    # createBuiltinAgents(), resolveModelWithFallback()
└── index.ts                    # builtinAgents export
```

## AGENT MODELS
| Agent | Model | Temp | Purpose |
|-------|-------|------|---------|
| xFabric Orchestrator | anthropic/claude-opus-4-5 | 0.1 | Primary orchestrator (fallback: kimi-k2.5 → glm-4.7 → gpt-5.2-codex → gemini-3-pro) |
| xFabric Builder | openai/gpt-5.2-codex | 0.1 | Autonomous deep worker, "The Legitimate Craftsman" (requires gpt-5.2-codex, no fallback) |
| xFabric Executor | anthropic/claude-sonnet-4-5 | 0.1 | Master orchestrator (fallback: kimi-k2.5 → gpt-5.2) |
| xFabric Advisor | openai/gpt-5.2 | 0.1 | Consultation, debugging |
| xFabric Researcher | zai-coding-plan/glm-4.7 | 0.1 | Docs, GitHub search (fallback: glm-4.7-free) |
| xFabric Explorer | xai/grok-code-fast-1 | 0.1 | Fast contextual grep (fallback: claude-haiku-4-5 → gpt-5-mini → gpt-5-nano) |
| xFabric Viewer | google/gemini-3-flash | 0.1 | PDF/image analysis |
| xFabric Planner | anthropic/claude-opus-4-5 | 0.1 | Strategic planning (fallback: kimi-k2.5 → gpt-5.2) |
| xFabric Consultant | anthropic/claude-opus-4-5 | 0.3 | Pre-planning analysis (fallback: kimi-k2.5 → gpt-5.2) |
| xFabric Reviewer | openai/gpt-5.2 | 0.1 | Plan validation (fallback: claude-opus-4-5) |
| xFabric Worker | anthropic/claude-sonnet-4-5 | 0.1 | Category-spawned executor |

## HOW TO ADD
1. Create `src/agents/my-agent.ts` exporting factory + metadata.
2. Add to `agentSources` in `src/agents/utils.ts`.
3. Update `AgentNameSchema` in `src/config/schema.ts`.
4. Register in `src/index.ts` initialization.

## TOOL RESTRICTIONS
| Agent | Denied Tools |
|-------|-------------|
| xFabric Advisor | write, edit, task, delegate_task |
| xFabric Researcher | write, edit, task, delegate_task, call_omo_agent |
| xFabric Explorer | write, edit, task, delegate_task, call_omo_agent |
| xFabric Viewer | Allowlist: read only |
| xFabric Worker | task, delegate_task |

## PATTERNS
- **Factory**: `createXXXAgent(model: string): AgentConfig`
- **Metadata**: `XXX_PROMPT_METADATA` with category, cost, triggers.
- **Tool restrictions**: `createAgentToolRestrictions(tools)` or `createAgentToolAllowlist(tools)`.
- **Thinking**: 32k budget tokens for xFabric Orchestrator, xFabric Advisor, xFabric Planner, xFabric Executor.

## ANTI-PATTERNS
- **Trust reports**: NEVER trust "I'm done" - verify outputs.
- **High temp**: Don't use >0.3 for code agents.
- **Sequential calls**: Use `delegate_task` with `run_in_background` for exploration.
- **xFabric Planner writing code**: Planner only - never implements.
