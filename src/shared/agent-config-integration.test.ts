import { describe, test, expect } from "bun:test"
import { migrateAgentNames } from "./migration"
import { getAgentDisplayName } from "./agent-display-names"
import { AGENT_MODEL_REQUIREMENTS } from "./model-requirements"

describe("Agent Config Integration", () => {
  describe("Old format config migration", () => {
    test("migrates old format agent keys to new xfabric names", () => {
      // given - config with old format keys
      const oldConfig = {
        Sisyphus: { model: "anthropic/claude-opus-4-5" },
        Atlas: { model: "anthropic/claude-opus-4-5" },
        "Prometheus (Planner)": { model: "anthropic/claude-opus-4-5" },
        "Metis (Plan Consultant)": { model: "anthropic/claude-sonnet-4-5" },
        "Momus (Plan Reviewer)": { model: "anthropic/claude-sonnet-4-5" },
      }

      // when - migration is applied
      const result = migrateAgentNames(oldConfig)

      // then - keys are new xfabric names
      expect(result.migrated).toHaveProperty("xfabric-orchestrator")
      expect(result.migrated).toHaveProperty("xfabric-executor")
      expect(result.migrated).toHaveProperty("xfabric-planner")
      expect(result.migrated).toHaveProperty("xfabric-consultant")
      expect(result.migrated).toHaveProperty("xfabric-reviewer")

      // then - old keys are removed
      expect(result.migrated).not.toHaveProperty("Sisyphus")
      expect(result.migrated).not.toHaveProperty("Atlas")
      expect(result.migrated).not.toHaveProperty("Prometheus (Planner)")
      expect(result.migrated).not.toHaveProperty("Metis (Plan Consultant)")
      expect(result.migrated).not.toHaveProperty("Momus (Plan Reviewer)")

      // then - values are preserved
      expect(result.migrated["xfabric-orchestrator"]).toEqual({ model: "anthropic/claude-opus-4-5" })
      expect(result.migrated["xfabric-executor"]).toEqual({ model: "anthropic/claude-opus-4-5" })
      expect(result.migrated["xfabric-planner"]).toEqual({ model: "anthropic/claude-opus-4-5" })

      // then - changed flag is true
      expect(result.changed).toBe(true)
    })

    test("preserves already migrated xfabric keys", () => {
      // given - config with new xfabric keys
      const config = {
        "xfabric-orchestrator": { model: "anthropic/claude-opus-4-5" },
        "xfabric-advisor": { model: "openai/gpt-5.2" },
        "xfabric-researcher": { model: "opencode/glm-4.7-free" },
      }

      // when - migration is applied
      const result = migrateAgentNames(config)

      // then - keys remain unchanged
      expect(result.migrated).toEqual(config)

      // then - changed flag is false
      expect(result.changed).toBe(false)
    })

    test("handles mixed case config", () => {
      // given - config with mixed old and new format
      const mixedConfig = {
        Sisyphus: { model: "anthropic/claude-opus-4-5" },
        "xfabric-advisor": { model: "openai/gpt-5.2" },
        "Prometheus (Planner)": { model: "anthropic/claude-opus-4-5" },
        "xfabric-researcher": { model: "opencode/glm-4.7-free" },
      }

      // when - migration is applied
      const result = migrateAgentNames(mixedConfig)

      // then - all keys are new xfabric names
      expect(result.migrated).toHaveProperty("xfabric-orchestrator")
      expect(result.migrated).toHaveProperty("xfabric-advisor")
      expect(result.migrated).toHaveProperty("xfabric-planner")
      expect(result.migrated).toHaveProperty("xfabric-researcher")

      // then - changed flag is true
      expect(result.changed).toBe(true)
    })
  })

  describe("Display name resolution", () => {
    test("returns correct display names for all builtin agents", () => {
      // given - xfabric config keys
      const agents = ["xfabric-orchestrator", "xfabric-executor", "xfabric-planner", "xfabric-consultant", "xfabric-reviewer", "xfabric-advisor", "xfabric-researcher", "xfabric-explorer", "xfabric-viewer"]

      // when - display names are requested
      const displayNames = agents.map((agent) => getAgentDisplayName(agent))

      // then - display names are correct
      expect(displayNames).toContain("xFabric Orchestrator (Ultraworker)")
      expect(displayNames).toContain("xFabric Executor (Plan Execution)")
      expect(displayNames).toContain("xFabric Planner (Plan Builder)")
      expect(displayNames).toContain("xFabric Consultant")
      expect(displayNames).toContain("xFabric Reviewer")
      expect(displayNames).toContain("xFabric Advisor")
      expect(displayNames).toContain("xFabric Researcher")
      expect(displayNames).toContain("xFabric Explorer")
      expect(displayNames).toContain("xFabric Viewer")
    })

    test("handles config keys case-insensitively", () => {
      // given - various case formats of config keys
      const keys = ["Xfabric-orchestrator", "Xfabric-executor", "XFABRIC-ORCHESTRATOR", "xfabric-executor", "xfabric-planner", "XFABRIC-PLANNER"]

      // when - display names are requested
      const displayNames = keys.map((key) => getAgentDisplayName(key))

      // then - correct display names are returned
      expect(displayNames[0]).toBe("xFabric Orchestrator (Ultraworker)")
      expect(displayNames[1]).toBe("xFabric Executor (Plan Execution)")
      expect(displayNames[2]).toBe("xFabric Orchestrator (Ultraworker)")
      expect(displayNames[3]).toBe("xFabric Executor (Plan Execution)")
      expect(displayNames[4]).toBe("xFabric Planner (Plan Builder)")
      expect(displayNames[5]).toBe("xFabric Planner (Plan Builder)")
    })

    test("returns original key for unknown agents", () => {
      // given - unknown agent key
      const unknownKey = "custom-agent"

      // when - display name is requested
      const displayName = getAgentDisplayName(unknownKey)

      // then - original key is returned
      expect(displayName).toBe(unknownKey)
    })
  })

  describe("Model requirements integration", () => {
    test("all model requirements use xfabric keys", () => {
      // given - AGENT_MODEL_REQUIREMENTS object
      const agentKeys = Object.keys(AGENT_MODEL_REQUIREMENTS)

      // when - checking key format
      const allXfabric = agentKeys.every((key) => key.startsWith("xfabric-"))

      // then - all keys are xfabric-prefixed
      expect(allXfabric).toBe(true)
    })

    test("model requirements include all builtin agents", () => {
      // given - expected builtin agents
      const expectedAgents = ["xfabric-orchestrator", "xfabric-executor", "xfabric-planner", "xfabric-consultant", "xfabric-reviewer", "xfabric-advisor", "xfabric-researcher", "xfabric-explorer", "xfabric-viewer"]

      // when - checking AGENT_MODEL_REQUIREMENTS
      const agentKeys = Object.keys(AGENT_MODEL_REQUIREMENTS)

      // then - all expected agents are present
      for (const agent of expectedAgents) {
        expect(agentKeys).toContain(agent)
      }
    })

    test("no uppercase keys in model requirements", () => {
      // given - AGENT_MODEL_REQUIREMENTS object
      const agentKeys = Object.keys(AGENT_MODEL_REQUIREMENTS)

      // when - checking for uppercase keys
      const uppercaseKeys = agentKeys.filter((key) => key !== key.toLowerCase())

      // then - no uppercase keys exist
      expect(uppercaseKeys).toEqual([])
    })
  })

  describe("End-to-end config flow", () => {
    test("old config migrates and displays correctly", () => {
      // given - old format config
      const oldConfig = {
        Sisyphus: { model: "anthropic/claude-opus-4-5", temperature: 0.1 },
        "Prometheus (Planner)": { model: "anthropic/claude-opus-4-5" },
      }

      // when - config is migrated
      const result = migrateAgentNames(oldConfig)

      // then - keys are new xfabric names
      expect(result.migrated).toHaveProperty("xfabric-orchestrator")
      expect(result.migrated).toHaveProperty("xfabric-planner")

      // when - display names are retrieved
      const orchestratorDisplay = getAgentDisplayName("xfabric-orchestrator")
      const plannerDisplay = getAgentDisplayName("xfabric-planner")

      // then - display names are correct
      expect(orchestratorDisplay).toBe("xFabric Orchestrator (Ultraworker)")
      expect(plannerDisplay).toBe("xFabric Planner (Plan Builder)")

      // then - config values are preserved
      expect(result.migrated["xfabric-orchestrator"]).toEqual({ model: "anthropic/claude-opus-4-5", temperature: 0.1 })
      expect(result.migrated["xfabric-planner"]).toEqual({ model: "anthropic/claude-opus-4-5" })
    })

    test("new config works without migration", () => {
      // given - new format config (already xfabric names)
      const newConfig = {
        "xfabric-orchestrator": { model: "anthropic/claude-opus-4-5" },
        "xfabric-executor": { model: "anthropic/claude-opus-4-5" },
      }

      // when - migration is applied (should be no-op)
      const result = migrateAgentNames(newConfig)

      // then - config is unchanged
      expect(result.migrated).toEqual(newConfig)

      // then - changed flag is false
      expect(result.changed).toBe(false)

      // when - display names are retrieved
      const orchestratorDisplay = getAgentDisplayName("xfabric-orchestrator")
      const executorDisplay = getAgentDisplayName("xfabric-executor")

      // then - display names are correct
      expect(orchestratorDisplay).toBe("xFabric Orchestrator (Ultraworker)")
      expect(executorDisplay).toBe("xFabric Executor (Plan Execution)")
    })
  })
})
