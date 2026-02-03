# mcp-server-simple

A lightweight Model Context Protocol (MCP) server implementation in TypeScript that exposes system statistics (CPU and Memory) as a tool.

## Features

- **get_system_stats**: A tool that returns current CPU load and memory usage details.
- Built with the official MCP TypeScript SDK.
- Uses `systeminformation` for reliable cross-platform stats.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/mcp-server-simple.git
   cd mcp-server-simple
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the project:
   ```bash
   npm run build
   ```

## Usage

### Running the server
To start the server on stdio:
```bash
npm start
```

### Integrating with Claude Desktop
Add the following to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "system-stats": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-server-simple/build/index.js"]
    }
  }
}
```

## Development

Run in development mode with auto-reload:
```bash
npm run dev
```

## License

ISC
