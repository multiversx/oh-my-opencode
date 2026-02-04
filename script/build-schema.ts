#!/usr/bin/env bun
import * as z from "zod"
import { zodToJsonSchema } from "zod-to-json-schema"
import { OhMyOpenCodeConfigSchema } from "../src/config/schema"

const SCHEMA_OUTPUT_PATH = "assets/xfabric-agents.schema.json"

async function main() {
  console.log("Generating JSON Schema...")

  const jsonSchema = zodToJsonSchema(OhMyOpenCodeConfigSchema, {
    target: "draft7",
  })

  const finalSchema = {
    $schema: "http://json-schema.org/draft-07/schema#",
    $id: "https://raw.githubusercontent.com/multiversx/oh-my-opencode/master/assets/xfabric-agents.schema.json",
    title: "xFabric Configuration",
    description: "Configuration schema for xfabric-agents plugin",
    ...jsonSchema,
  }

  await Bun.write(SCHEMA_OUTPUT_PATH, JSON.stringify(finalSchema, null, 2))

  console.log(`✓ JSON Schema generated: ${SCHEMA_OUTPUT_PATH}`)
}

main()
