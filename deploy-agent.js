const path = require("path");
const fs = require("fs");
const { spawn } = require("child_process");

function createAndDeployAgent(agentName) {
  return new Promise((resolve, reject) => {
    const basePath = path.join(__dirname, "agents", "base");
    const agentPath = path.join(__dirname, "agents", agentName);

    console.log("📂 Base path:", basePath);
    console.log("📂 New agent path:", agentPath);

    // Ensure base exists
    if (!fs.existsSync(basePath)) {
      return reject(new Error(`Base agent not found at ${basePath}`));
    }

    // Create new agent dir
    if (!fs.existsSync(agentPath)) {
      fs.mkdirSync(agentPath, { recursive: true });
    }

    // Copy base files (including Dockerfile)
    copyRecursiveSync(basePath, agentPath);
    console.log("✅ Base agent copied to", agentPath);

    // Create livekit.toml
    const tomlContent = `
[project]
subdomain = "testdevelopment-79noiz8e"

[agent]
project = "testdevelopment"

[build]
dockerfile = "Dockerfile"

[deploy]
command = "node index.js"

[env]
OPENAI_API_KEY = "${process.env.OPENAI_API_KEY || "your-openai-key"}"
DEEPGRAM_API_KEY = "${process.env.DEEPGRAM_API_KEY || "your-deepgram-key"}"
`;
    fs.writeFileSync(path.join(agentPath, "livekit.toml"), tomlContent.trim());
    console.log("⚙️  livekit.toml created for agent:", agentName);

    // Step 1: create agent (directory name + toml define the agent)
    console.log(`🚀 Creating agent in project 'testdevelopment'...`);
    const create = spawn(
      "lk",
      ["agent", "create", "--project", "testdevelopment"],
      { cwd: agentPath, stdio: "inherit", env: process.env }
    );

    create.on("close", (createCode) => {
      if (createCode !== 0) {
        return reject(new Error("Agent creation failed"));
      }

      console.log(`✅ Agent created successfully`);

      // Step 2: deploy agent
      console.log(`🚀 Deploying agent with Docker...`);
      const deploy = spawn("lk", ["agent", "deploy"], {
        cwd: agentPath,
        stdio: "inherit",
        env: process.env,
      });

      deploy.on("close", (deployCode) => {
        if (deployCode !== 0) {
          return reject(new Error(`Deployment failed with exit code ${deployCode}`));
        }

        console.log(`✅ Agent ${agentName} deployed successfully`);

        // Step 3: stream logs
        console.log(`📜 Streaming logs for agent...`);
        const logs = spawn("lk", ["agent", "logs", "--follow"], {
          cwd: agentPath,
          stdio: "inherit",
          env: process.env,
        });

        logs.on("close", (logsCode) => {
          console.log(`📜 Log stream ended with code ${logsCode}`);
        });

        resolve();
      });
    });
  });
}

// Helper: copy directories recursively
function copyRecursiveSync(src, dest) {
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      if (!fs.existsSync(destPath)) {
        fs.mkdirSync(destPath);
      }
      copyRecursiveSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

module.exports = { createAndDeployAgent };
