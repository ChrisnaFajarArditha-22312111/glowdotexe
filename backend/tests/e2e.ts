import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";

const PORT = process.env.E2E_PORT || "4010";
const BASE_URL = process.env.E2E_BASE_URL || `http://localhost:${PORT}`;

interface ApiResponse<T = unknown> {
  success: boolean;
  metadata?: {
    message: string;
    status: number;
  };
  status?: number;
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

  try {
    await step("GET /api/health returns healthy", async () => {
      const res = await request<{ status: string }>("/api/health");
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.status, 200);
      assert.equal(res.body.metadata?.status, 200);
      assert.equal(res.body.metadata?.message, "Success");
      assert.equal(res.body.data?.status, "healthy");
    });

    await step("OPTIONS /api/products handles CORS for FE", async () => {
      const res = await fetch(`${BASE_URL}/api/products`, {
        method: "OPTIONS",
        headers: { Origin: "http://localhost:3000" },
      });
      assert.equal(res.status, 204);
      assert.equal(
        res.headers.get("access-control-allow-origin"),
        "http://localhost:3000"
      );
    });

    await step("GET /api/products lists seeded products & filters", async () => {
      const all = await request<Array<{ id: number; slug: string }>>(
        "/api/products"
      );
      assert.equal(all.status, 200);
      assert.equal(all.body.success, true);
      assert.ok((all.body.data?.length ?? 0) >= 30);

      const filtered = await request<Array<{ category: string }>>(
        "/api/products?category=serum"
      );
      assert.equal(filtered.status, 200);
      assert.ok((filtered.body.data?.length ?? 0) >= 1);
      assert.ok(filtered.body.data?.every((p) => p.category === "serum"));
    });

    await step("GET /api/products/[slug] returns product detail", async () => {
      const res = await request<{ slug: string }>(
        "/api/products/glowify-niacinamide-10-glow-serum"
      );
      assert.equal(res.status, 200);
      assert.equal(res.body.data?.slug, "glowify-niacinamide-10-glow-serum");
    });

    await step("Protected routes reject unauthenticated requests", async () => {
      const prodRes = await request("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Unauthorized" }),
      });
      assert.equal(prodRes.status, 401);

      const partnerRes = await request("/api/partners");
      assert.equal(partnerRes.status, 401);
    });

    let adminToken = "";

    await step("POST /api/auth/login rejects wrong password & accepts admin", async () => {
      const bad = await request("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "admin@glowify.id",
          password: "wrong-password",
        }),
      });
      assert.equal(bad.status, 401);

      const good = await request<{ token: string; admin: { email: string } }>(
        "/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: "admin@glowify.id",
            password: "admin123",
          }),
        }
      );
      assert.equal(good.status, 200);
      assert.equal(good.body.data?.admin.email, "admin@glowify.id");
      assert.ok(good.body.data?.token);
      adminToken = good.body.data.token;
    });

    await step("GET /api/auth/me verifies admin token", async () => {
      const res = await request<{ email: string }>("/api/auth/me", {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      assert.equal(res.status, 200);
      assert.equal(res.body.data?.email, "admin@glowify.id");
    });

    let createdProductId = 0;

    await step("CMS Product CRUD (create -> read -> update -> delete)", async () => {
      const createRes = await request<{ id: number; price: number }>(
        "/api/products",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({
            name: "Glowify E2E Test Serum",
            category: "serum",
            skinType: "all",
            concern: "hydration",
            price: 110000,
            description: "Produk sementara untuk pengujian E2E.",
            ingredients: "Hyaluronic Acid, Panthenol",
            imageUrl: "https://placehold.co/600x600",
          }),
        }
      );
      assert.equal(createRes.status, 201);
      assert.equal(createRes.body.status, 201);
      assert.equal(createRes.body.metadata?.status, 201);
      createdProductId = createRes.body.data!.id;

      const conflictRes = await request("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          name: "Glowify Duplicate Slug Serum",
          slug: "glowify-niacinamide-10-glow-serum",
          category: "serum",
          skinType: "all",
          concern: "dullness",
          price: 110000,
          description: "Uji konflik slug produk 409.",
          ingredients: "Niacinamide",
          imageUrl: "https://placehold.co/600x600",
        }),
      });
      assert.equal(conflictRes.status, 409);
      assert.equal(conflictRes.body.status, 409);
      assert.equal(conflictRes.body.metadata?.status, 409);

      const patchRes = await request<{ price: number }>(
        `/api/products/${createdProductId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({ price: 95000 }),
        }
      );
      assert.equal(patchRes.status, 200);
      assert.equal(patchRes.body.data?.price, 95000);

      const delRes = await request(`/api/products/${createdProductId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      assert.equal(delRes.status, 200);

      const afterDel = await request(`/api/products/${createdProductId}`);
      assert.equal(afterDel.status, 404);
    });

    await step("Partner Flow (FE submit -> CMS list -> CMS approve)", async () => {
      const submitRes = await request<{ id: number; status: string }>(
        "/api/partners",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            businessName: "Klinik E2E Glow",
            partnerType: "klinik",
            contactName: "Tester E2E",
            phone: "081200001111",
            email: "e2e@klinikglow.id",
            address: "Jl. Pengujian No. 1, Bandar Lampung",
            notes: "Pengajuan dari E2E test",
          }),
        }
      );
      assert.equal(submitRes.status, 201);
      assert.equal(submitRes.body.data?.status, "pending");
      const partnerId = submitRes.body.data!.id;

      const duplicatePartnerRes = await request("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: "Klinik E2E Glow",
          partnerType: "klinik",
          contactName: "Tester E2E",
          phone: "081200001111",
          email: "e2e@klinikglow.id",
          address: "Jl. Pengujian No. 1, Bandar Lampung",
        }),
      });
      assert.equal(duplicatePartnerRes.status, 409);
      assert.equal(duplicatePartnerRes.body.metadata?.status, 409);

      const listRes = await request<Array<{ id: number }>>(
        "/api/partners?status=pending",
        {
          headers: { Authorization: `Bearer ${adminToken}` },
        }
      );
      assert.equal(listRes.status, 200);
      assert.ok(listRes.body.data?.some((p) => p.id === partnerId));

      const approveRes = await request<{ status: string }>(
        `/api/partners/${partnerId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({
            status: "approved",
            notes: "Disetujui oleh E2E test",
          }),
        }
      );
      assert.equal(approveRes.status, 200);
      assert.equal(approveRes.body.data?.status, "approved");
    });

    await step("POST /api/quiz/recommend returns routine & products", async () => {
      const res = await request<{
        routine: { morning: string[]; night: string[] };
        recommendedProducts: Array<{ id: number }>;
      }>("/api/quiz/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skinType: "oily", concern: "acne" }),
      });
      assert.equal(res.status, 200);
      assert.ok((res.body.data?.routine.morning.length ?? 0) > 0);
      assert.ok((res.body.data?.recommendedProducts.length ?? 0) > 0);
    });

    await step("POST /api/ai/chat returns skincare reply", async () => {
      const res = await request<{ reply: string }>("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: "Kulit saya oily dan berjerawat, cocok pakai apa?",
        }),
      });
      assert.equal(res.status, 200);
      assert.ok((res.body.data?.reply.length ?? 0) > 10);
    });

    console.log(`\nSemua ${passed} E2E test berhasil!`);
  } finally {
    if (server?.pid) {
      try {
        process.kill(-server.pid, "SIGTERM");
      } catch {
        server.kill("SIGTERM");
      }
    }
  }
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
