import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { spawn } from "child_process";

async function testMCPServer() {
    console.log("Starting MCP Server Test...\n");

    // Create client
    const client = new Client(
        {
            name: "test-client",
            version: "1.0.0",
        },
        {
            capabilities: {},
        }
    );

    // Spawn the server process
    const serverProcess = spawn("node", ["dist/index.js"], {
        cwd: process.cwd(),
    });

    // Create transport
    const transport = new StdioClientTransport({
        command: "node",
        args: ["dist/index.js"],
    });

    try {
        // Connect to server
        await client.connect(transport);
        console.log("Connected to MCP server\n");

        // Test 1: List available tools
        console.log("Test 1: Listing available tools...");
        const toolsList = await client.listTools();
        console.log("Available tools:", JSON.stringify(toolsList, null, 2));
        console.log("\n");

        // Test 2: Search for keyword "MCP"
        console.log('Test 2: Searching for keyword "MCP"...');
        const result1 = await client.callTool({
            name: "searchFile",
            arguments: {
                keyword: "MCP",
            },
        });
        console.log("Result:", JSON.stringify(result1, null, 2));
        console.log("\n");

        // Test 3: Search for keyword "AI"
        console.log('Test 3: Searching for keyword "AI"...');
        const result2 = await client.callTool({
            name: "searchFile",
            arguments: {
                keyword: "AI",
            },
        });
        console.log("Result:", JSON.stringify(result2, null, 2));
        console.log("\n");

        // Test 4: Search for non-existent keyword
        console.log('Test 4: Searching for keyword "XYZ" (should find no matches)...');
        const result3 = await client.callTool({
            name: "searchFile",
            arguments: {
                keyword: "XYZ",
            },
        });
        console.log("Result:", JSON.stringify(result3, null, 2));
        console.log("\n");

        // Test 5: Search with custom file path
        console.log('Test 5: Searching with custom file path...');
        const result4 = await client.callTool({
            name: "searchFile",
            arguments: {
                keyword: "test",
                filePath: "./sample.txt",
            },
        });
        console.log("Result:", JSON.stringify(result4, null, 2));
        console.log("\n");

        console.log("All tests completed successfully!");
    } catch (error) {
        console.error("Test failed:", error);
    } finally {
        // Cleanup
        await client.close();
        serverProcess.kill();
        console.log("\nTest client shut down");
    }
}

testMCPServer().catch(console.error);
