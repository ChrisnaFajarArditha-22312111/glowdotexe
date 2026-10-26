import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function ok<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

export function fail(message: string, status = 400, details?: unknown) {
  return NextResponse.json(
    details !== undefined
      ? { success: false, message, details }
      : { success: false, message },
    { status }
  );
}

export function handleZodError(error: ZodError) {
  const firstIssue = error.issues[0];
  const message = firstIssue
    ? `${firstIssue.path.join(".") || "input"}: ${firstIssue.message}`
    : "Data tidak valid";
  return fail(message, 400, error.flatten().fieldErrors);
}
