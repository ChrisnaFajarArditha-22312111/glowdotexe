import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";

const PORT = process.env.E2E_PORT || "4010";
const BASE_URL = process.env.E2E_BASE_URL || `http://localhost:${PORT}`;

interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
}

async function request<T = unknown>(
  path: string,
  init: RequestInit = {}
): Promise<{ status: number; headers: Headers; body: ApiResponse<T> }> {
  const res = await fetch(`${BASE_URL}${path}`, init);
  const text = await res.text();
  let body: ApiResponse<T>;
  try {
    body = JSON.parse(text) as ApiResponse<T>;
  } catch {
    body = { success: false, message: text };
  }
  return { status: res.status, headers: res.headers, body };
}

async function waitForServer(timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/api/health`);
      if (res.ok) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server tidak merespons di ${BASE_URL} dalam ${timeoutMs}ms`);
}

function startServer(): ChildProcess {
  return spawn("npx", ["next", "start", "-p", PORT], {
    stdio: "ignore",
    detached: true,
    env: { ...process.env, PORT },
  });
}

async function runTests() {
  let server: ChildProcess | null = null;
  const externalServer = Boolean(process.env.E2E_BASE_URL);

  if (!externalServer) {
    console.log(`Memulai server E2E di ${BASE_URL}...`);
    server = startServer();
    await waitForServer();
  }

  let passed = 0;
  async function step(name: string, fn: () => Promise<void>) {
    try {
      await fn();
      passed += 1;
      console.log(`✓ ${name}`);
    } catch (err) {
      console.error(`✗ ${name}`);
      throw err;
    }
  }
