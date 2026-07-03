#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const requestedRoot = process.argv[2] || process.cwd();
const rootDir = path.resolve(requestedRoot);

function normalizeForOutput(absolutePath) {
  const rel = path.relative(rootDir, absolutePath);
  return rel === "" ? "." : rel.split(path.sep).join("/");
}

async function assertInsideRoot(inputPath = ".") {
  const resolvedPath = path.resolve(rootDir, inputPath);
  const relative = path.relative(rootDir, resolvedPath);
  const escapesRoot = relative.startsWith("..") || path.isAbsolute(relative);

  if (escapesRoot) {
    throw new Error(`Path is outside allowed root: ${inputPath}`);
  }

  return resolvedPath;
}

async function readTextFile(inputPath, { head, tail } = {}) {
  const safePath = await assertInsideRoot(inputPath);
  const stats = await fs.stat(safePath);

  if (!stats.isFile()) {
    throw new Error(`Not a file: ${inputPath}`);
  }

  const content = await fs.readFile(safePath, "utf8");
  const lines = content.split(/\r?\n/);

  if (Number.isInteger(head) && head > 0) {
    return lines.slice(0, head).join("\n");
  }

  if (Number.isInteger(tail) && tail > 0) {
    return lines.slice(Math.max(0, lines.length - tail)).join("\n");
  }

  return content;
}

async function listDirectory(inputPath = ".") {
  const safePath = await assertInsideRoot(inputPath);
  const stats = await fs.stat(safePath);

  if (!stats.isDirectory()) {
    throw new Error(`Not a directory: ${inputPath}`);
  }

  const entries = await fs.readdir(safePath, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));

  return entries
    .map((entry) => `${entry.isDirectory() ? "[DIR]" : "[FILE]"} ${entry.name}`)
    .join("\n");
}

async function buildTree(inputPath = ".", maxDepth = 4, currentDepth = 0) {
  const safePath = await assertInsideRoot(inputPath);
  const entries = await fs.readdir(safePath, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));

  const tree = [];
  for (const entry of entries) {
    const absoluteChild = path.join(safePath, entry.name);
    const node = {
      name: entry.name,
      path: normalizeForOutput(absoluteChild),
      type: entry.isDirectory() ? "directory" : "file"
    };

    if (entry.isDirectory() && currentDepth < maxDepth) {
      node.children = await buildTree(node.path, maxDepth, currentDepth + 1);
    }

    tree.push(node);
  }

  return tree;
}

async function searchText(inputPath = ".", query, { maxResults = 200, caseSensitive = false } = {}) {
  if (!query || !query.trim()) {
    throw new Error("query is required");
  }

  const safeStart = await assertInsideRoot(inputPath);
  const matches = [];

  const walk = async (dirPath) => {
    if (matches.length >= maxResults) {
      return;
    }

    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    for (const entry of entries) {
      if (matches.length >= maxResults) {
        return;
      }

      const fullPath = path.join(dirPath, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
        continue;
      }

      if (!entry.isFile()) {
        continue;
      }

      let fileContent;
      try {
        fileContent = await fs.readFile(fullPath, "utf8");
      } catch {
        continue;
      }

      const lines = fileContent.split(/\r?\n/);
      for (let i = 0; i < lines.length; i += 1) {
        const line = lines[i];
        const haystack = caseSensitive ? line : line.toLowerCase();
        const needle = caseSensitive ? query : query.toLowerCase();

        if (haystack.includes(needle)) {
          matches.push(`${normalizeForOutput(fullPath)}:${i + 1}: ${line.trim()}`);
          if (matches.length >= maxResults) {
            return;
          }
        }
      }
    }
  };

  await walk(safeStart);
  return matches;
}

const server = new McpServer({
  name: "claude-readonly-workspace-server",
  version: "1.0.0"
});

server.registerTool(
  "list_allowed_directories",
  {
    title: "List Allowed Directories",
    description: "Returns the single workspace root this server can read.",
    inputSchema: {},
    outputSchema: { content: z.string() },
    annotations: { readOnlyHint: true }
  },
  async () => {
    const text = `Allowed read root:\n${rootDir}`;
    return {
      content: [{ type: "text", text }],
      structuredContent: { content: text }
    };
  }
);

server.registerTool(
  "list_directory",
  {
    title: "List Directory",
    description: "Lists files and folders under a relative path within the allowed root.",
    inputSchema: {
      path: z.string().optional().default(".")
    },
    outputSchema: { content: z.string() },
    annotations: { readOnlyHint: true }
  },
  async (args) => {
    const text = await listDirectory(args.path);
    return {
      content: [{ type: "text", text }],
      structuredContent: { content: text }
    };
  }
);

server.registerTool(
  "read_text_file",
  {
    title: "Read Text File",
    description: "Reads a UTF-8 text file in the allowed root.",
    inputSchema: {
      path: z.string(),
      head: z.number().int().positive().optional(),
      tail: z.number().int().positive().optional()
    },
    outputSchema: { content: z.string() },
    annotations: { readOnlyHint: true }
  },
  async (args) => {
    if (args.head && args.tail) {
      throw new Error("Use only one of head or tail");
    }

    const text = await readTextFile(args.path, { head: args.head, tail: args.tail });
    return {
      content: [{ type: "text", text }],
      structuredContent: { content: text }
    };
  }
);

server.registerTool(
  "directory_tree",
  {
    title: "Directory Tree",
    description: "Returns a recursive JSON tree from a relative path.",
    inputSchema: {
      path: z.string().optional().default("."),
      maxDepth: z.number().int().min(0).max(20).optional().default(4)
    },
    outputSchema: { content: z.string() },
    annotations: { readOnlyHint: true }
  },
  async (args) => {
    const tree = await buildTree(args.path, args.maxDepth);
    const text = JSON.stringify(tree, null, 2);
    return {
      content: [{ type: "text", text }],
      structuredContent: { content: text }
    };
  }
);

server.registerTool(
  "search_text",
  {
    title: "Search Text",
    description: "Recursively searches text in files under the allowed root.",
    inputSchema: {
      path: z.string().optional().default("."),
      query: z.string(),
      caseSensitive: z.boolean().optional().default(false),
      maxResults: z.number().int().min(1).max(2000).optional().default(200)
    },
    outputSchema: { content: z.string() },
    annotations: { readOnlyHint: true }
  },
  async (args) => {
    const rows = await searchText(args.path, args.query, {
      caseSensitive: args.caseSensitive,
      maxResults: args.maxResults
    });
    const text = rows.length > 0 ? rows.join("\n") : "No matches found";
    return {
      content: [{ type: "text", text }],
      structuredContent: { content: text }
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
console.error(`Claude Readonly MCP Server running with root: ${rootDir}`);