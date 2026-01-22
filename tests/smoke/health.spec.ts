import { test, expect } from "@playwright/test";

test.describe("@smoke", () => {
  test("GET graph/all returns top level json keys and arrays", async ({ request }) => {

    const response = await request.get(`/ple/api/v1/bff/workstation/graph/all`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body.items)).toBeTruthy();

    expect(body.mapsWithChildren).toBeDefined();
    expect(body.mapsWithChildren).toHaveProperty("maps");
    expect(Array.isArray(body.mapsWithChildren.maps)).toBeTruthy();

    expect(Array.isArray(body.tags)).toBeTruthy();

    expect(body.statusGraph).toBeDefined();
    expect(body.statusGraph).toHaveProperty("nodes");
    expect(body.statusGraph).toHaveProperty("edges");
    expect(Array.isArray(body.statusGraph.nodes)).toBeTruthy();
    expect(Array.isArray(body.statusGraph.edges)).toBeTruthy();

    expect(body.locationAwareGraph).toBeDefined();
    expect(body.locationAwareGraph).toHaveProperty("nodes");
    expect(body.locationAwareGraph).toHaveProperty("edges");
    expect(Array.isArray(body.locationAwareGraph.nodes)).toBeTruthy();
    expect(Array.isArray(body.locationAwareGraph.edges)).toBeTruthy();
});
})
