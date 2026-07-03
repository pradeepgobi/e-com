# Claude MCP (Read-Only, Full Folder)

This workspace includes a custom MCP server at `mcp/claude-readonly-server.mjs`.

It gives Claude read-only tools for this project folder:

- `list_allowed_directories`
- `list_directory`
- `read_text_file`
- `directory_tree`
- `search_text`

## 1) Install dependencies

From project root:

```bash
npm install
```

## 2) Run server manually (optional test)

```bash
npm run mcp:claude:readonly
```

This starts the server over stdio and locks access to this workspace root.

## 3) Claude Desktop config

Use a config like this (also provided in `mcp/claude_desktop_config.example.json`):

```json
{
  "mcpServers": {
    "college-marketplace-readonly": {
      "command": "node",
      "args": [
        "R:/ecom c2c/College Marketplace UI_UX Prototype/mcp/claude-readonly-server.mjs",
        "R:/ecom c2c/College Marketplace UI_UX Prototype"
      ]
    }
  }
}
```

## Notes

- The server blocks path traversal and only reads inside the configured root.
- No write/edit/delete tools are exposed.
- You can point the second argument to any other folder if needed.