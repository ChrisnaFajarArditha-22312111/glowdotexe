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
