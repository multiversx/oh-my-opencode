import { describe, it, expect } from "bun:test"
import { AGENT_DISPLAY_NAMES, getAgentDisplayName } from "./agent-display-names"

describe("getAgentDisplayName", () => {
  it("returns display name for lowercase config key (new format)", () => {
    // given config key "xfabric-orchestrator"
    const configKey = "xfabric-orchestrator"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "xFabric Orchestrator (Ultraworker)"
    expect(result).toBe("xFabric Orchestrator (Ultraworker)")
  })

  it("returns display name for uppercase config key (old format - case-insensitive)", () => {
    // given config key "Xfabric-orchestrator" (old format)
    const configKey = "Xfabric-orchestrator"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "xFabric Orchestrator (Ultraworker)" (case-insensitive lookup)
    expect(result).toBe("xFabric Orchestrator (Ultraworker)")
  })

  it("returns original key for unknown agents (fallback)", () => {
    // given config key "custom-agent"
    const configKey = "custom-agent"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "custom-agent" (original key unchanged)
    expect(result).toBe("custom-agent")
  })

  it("returns display name for xfabric-executor", () => {
    // given config key "xfabric-executor"
    const configKey = "xfabric-executor"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "xFabric Executor (Plan Execution)"
    expect(result).toBe("xFabric Executor (Plan Execution)")
  })

  it("returns display name for xfabric-planner", () => {
    // given config key "xfabric-planner"
    const configKey = "xfabric-planner"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "xFabric Planner (Plan Builder)"
    expect(result).toBe("xFabric Planner (Plan Builder)")
  })

  it("returns display name for xfabric-worker", () => {
    // given config key "xfabric-worker"
    const configKey = "xfabric-worker"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "xFabric Worker"
    expect(result).toBe("xFabric Worker")
  })

  it("returns display name for xfabric-consultant", () => {
    // given config key "xfabric-consultant"
    const configKey = "xfabric-consultant"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "xFabric Consultant"
    expect(result).toBe("xFabric Consultant")
  })

  it("returns display name for xfabric-reviewer", () => {
    // given config key "xfabric-reviewer"
    const configKey = "xfabric-reviewer"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "xFabric Reviewer"
    expect(result).toBe("xFabric Reviewer")
  })

  it("returns display name for xfabric-advisor", () => {
    // given config key "xfabric-advisor"
    const configKey = "xfabric-advisor"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "xFabric Advisor"
    expect(result).toBe("xFabric Advisor")
  })

  it("returns display name for xfabric-researcher", () => {
    // given config key "xfabric-researcher"
    const configKey = "xfabric-researcher"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "xFabric Researcher"
    expect(result).toBe("xFabric Researcher")
  })

  it("returns display name for xfabric-explorer", () => {
    // given config key "xfabric-explorer"
    const configKey = "xfabric-explorer"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "xFabric Explorer"
    expect(result).toBe("xFabric Explorer")
  })

  it("returns display name for xfabric-viewer", () => {
    // given config key "xfabric-viewer"
    const configKey = "xfabric-viewer"

    // when getAgentDisplayName called
    const result = getAgentDisplayName(configKey)

    // then returns "xFabric Viewer"
    expect(result).toBe("xFabric Viewer")
  })
})

describe("AGENT_DISPLAY_NAMES", () => {
  it("contains all expected agent mappings", () => {
    // given expected mappings
    const expectedMappings = {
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

    // when checking the constant
    // then contains all expected mappings
    expect(AGENT_DISPLAY_NAMES).toEqual(expectedMappings)
  })
})
