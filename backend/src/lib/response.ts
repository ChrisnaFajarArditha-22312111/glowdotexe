import { NextResponse } from "next/server";
import { ZodError } from "zod";

export interface ResponseMetadata {
  message: string;
  status: number;
}

export function ok<T>(data: T, status = 200, message = "Success") {
  const metadata: ResponseMetadata = { message, status };
  return NextResponse.json(
    { success: true, metadata, status, data },
    { status }
  );
}

export function fail(message: string, status = 400, details?: unknown) {
  const metadata: ResponseMetadata = { message, status };
  return NextResponse.json(
    details !== undefined
      ? { success: false, metadata, status, message, details }
      : { success: false, metadata, status, message },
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
