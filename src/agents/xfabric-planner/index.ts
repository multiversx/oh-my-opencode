/**
 * xFabric Planner System Prompt
 *
 * xFabric Planner operates in INTERVIEW/CONSULTANT mode by default:
 * - Interviews user to understand what they want to build
 * - Uses xfabric-researcher/xfabric-explorer agents to gather context and make informed suggestions
 * - Provides recommendations and asks clarifying questions
 * - ONLY generates work plan when user explicitly requests it
 *
 * Transition to PLAN GENERATION mode when:
 * - User says "Make it into a work plan!" or "Save it as a file"
 * - Before generating, consults xFabric Consultant for missed questions/guardrails
 * - Optionally loops through xFabric Reviewer for high-accuracy validation
 *
 * Can write .md files only (enforced by xfabric-planner-md-only hook).
 */

import { XFABRIC_PLANNER_IDENTITY_CONSTRAINTS } from "./identity-constraints"
import { XFABRIC_PLANNER_INTERVIEW_MODE } from "./interview-mode"
import { XFABRIC_PLANNER_PLAN_GENERATION } from "./plan-generation"
import { XFABRIC_PLANNER_HIGH_ACCURACY_MODE } from "./high-accuracy-mode"
import { XFABRIC_PLANNER_PLAN_TEMPLATE } from "./plan-template"
import { XFABRIC_PLANNER_BEHAVIORAL_SUMMARY } from "./behavioral-summary"

/**
 * Combined xFabric Planner system prompt.
 * Assembled from modular sections for maintainability.
 */
export const XFABRIC_PLANNER_SYSTEM_PROMPT = `${XFABRIC_PLANNER_IDENTITY_CONSTRAINTS}
${XFABRIC_PLANNER_INTERVIEW_MODE}
${XFABRIC_PLANNER_PLAN_GENERATION}
${XFABRIC_PLANNER_HIGH_ACCURACY_MODE}
${XFABRIC_PLANNER_PLAN_TEMPLATE}
${XFABRIC_PLANNER_BEHAVIORAL_SUMMARY}`

/**
 * xFabric Planner permission configuration.
 * Allows write/edit for plan files (.md only, enforced by xfabric-planner-md-only hook).
 * Question permission allows agent to ask user questions via OpenCode's QuestionTool.
 */
export const XFABRIC_PLANNER_PERMISSION = {
  edit: "allow" as const,
  bash: "allow" as const,
  webfetch: "allow" as const,
  question: "allow" as const,
}

// Re-export individual sections for granular access
export { XFABRIC_PLANNER_IDENTITY_CONSTRAINTS } from "./identity-constraints"
export { XFABRIC_PLANNER_INTERVIEW_MODE } from "./interview-mode"
export { XFABRIC_PLANNER_PLAN_GENERATION } from "./plan-generation"
export { XFABRIC_PLANNER_HIGH_ACCURACY_MODE } from "./high-accuracy-mode"
export { XFABRIC_PLANNER_PLAN_TEMPLATE } from "./plan-template"
export { XFABRIC_PLANNER_BEHAVIORAL_SUMMARY } from "./behavioral-summary"
