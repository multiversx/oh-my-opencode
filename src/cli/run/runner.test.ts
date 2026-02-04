import { describe, it, expect } from "bun:test"
import type { OhMyOpenCodeConfig } from "../../config"
import { resolveRunAgent } from "./runner"

const createConfig = (overrides: Partial<OhMyOpenCodeConfig> = {}): OhMyOpenCodeConfig => ({
  ...overrides,
})

describe("resolveRunAgent", () => {
  it("uses CLI agent over env and config", () => {
    // given
    const config = createConfig({ default_run_agent: "xfabric-planner" })
    const env = { OPENCODE_DEFAULT_AGENT: "xfabric-executor" }

    // when
    const agent = resolveRunAgent(
      { message: "test", agent: "xfabric-builder" },
      config,
      env
    )

    // then
    expect(agent).toBe("xfabric-builder")
  })

  it("uses env agent over config", () => {
    // given
    const config = createConfig({ default_run_agent: "xfabric-planner" })
    const env = { OPENCODE_DEFAULT_AGENT: "xfabric-executor" }

    // when
    const agent = resolveRunAgent({ message: "test" }, config, env)

    // then
    expect(agent).toBe("xfabric-executor")
  })

  it("uses config agent over default", () => {
    // given
    const config = createConfig({ default_run_agent: "xfabric-planner" })

    // when
    const agent = resolveRunAgent({ message: "test" }, config, {})

    // then
    expect(agent).toBe("xfabric-planner")
  })

  it("falls back to xfabric-orchestrator when none set", () => {
    // given
    const config = createConfig()

    // when
    const agent = resolveRunAgent({ message: "test" }, config, {})

    // then
    expect(agent).toBe("xfabric-orchestrator")
  })

  it("skips disabled xfabric-orchestrator for next available core agent", () => {
    // given
    const config = createConfig({ disabled_agents: ["xfabric-orchestrator"] })

    // when
    const agent = resolveRunAgent({ message: "test" }, config, {})

    // then
    expect(agent).toBe("xfabric-builder")
  })
})
