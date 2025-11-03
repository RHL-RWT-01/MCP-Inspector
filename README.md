# Keyword Search MCP Server

A Model Context Protocol (MCP) server that searches for keywords in text files.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Build the Project

```bash
npm run build
```

### 3. Test the Server

```bash
npm test
```

## Testing Methods

### Method 1: Automated Test Client (Recommended)

Run the test client that automatically tests all server functionality:

```bash
npm run test:client
```

### Method 2: MCP Inspector (Interactive Testing)

Use the official MCP Inspector for interactive debugging:

1. Install the MCP Inspector globally:

```bash
npm install -g @modelcontextprotocol/inspector
```

2. Run the inspector:

```bash
npx @modelcontextprotocol/inspector node dist/index.js
```

This will open a web interface where you can:

- See available tools
- Call tools with custom parameters
- View real-time logs and responses

## Available Commands

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled server
- `npm run dev` - Build and run in one command
- `npm run test:client` - Run automated tests

## Tool Documentation

### searchFile

Searches for a keyword in a text file (case-insensitive).

**Parameters:**

- `keyword` (required): The keyword to search for
- `filePath` (optional): Path to the file (defaults to `./sample.txt`)

**Returns:**

- Message with number of matches found
- Array of matching lines with line numbers
- Or error message if file not found

**Example Response:**

```json
{
  "message": "Found 2 match(es) for 'MCP':",
  "matches": [
    {
      "lineNumber": 2,
      "text": "The MCP server will search for a given keyword inside this file."
    },
    {
      "lineNumber": 4,
      "text": "Learning with Salesforce and MCP together."
    }
  ]
}
```

