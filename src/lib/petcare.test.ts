import { describe, expect, it } from "vitest";
import { canTransition, MSG_NO_RESULTS, SAMPLE_PROFILES, SAMPLE_SERVICES, searchListings, toListings, validateService } from "./petcare";

const ok = { title: "Paseo", category: "Paseador" as const, description: "Paseo largo por el parque con fotos", price: "20000" };
describe("petcare rules", () => {
  it("blocks publishing without category", () => expect(validateService({ ...ok, category: "" }).category).toBeTruthy());
  it("blocks publishing with incomplete description", () => expect(validateService({ ...ok, description: "corto" }).description).toBeTruthy());
  it("accepts a complete service", () => expect(validateService(ok)).toEqual({}));
  it("has at least 4 sample listings", () => expect(toListings(SAMPLE_SERVICES, SAMPLE_PROFILES).length).toBeGreaterThanOrEqual(4));
  it("hides inactive services", () => {
    const l = toListings([{ ...SAMPLE_SERVICES[0]!, active: false }], SAMPLE_PROFILES);
    expect(l).toHaveLength(0);
  });
  it("filters by category and city", () => {
    const l = toListings(SAMPLE_SERVICES, SAMPLE_PROFILES);
    const r = searchListings(l, { q: "", category: "Paseador", city: "Bogotá" });
    expect(r.length).toBe(2);
    expect(searchListings(l, { q: "", category: "Paseador", city: "Cali" })).toEqual([]);
    expect(MSG_NO_RESULTS).toBe("No se encontraron resultados para los criterios seleccionados");
  });
  it("booking transitions", () => {
    expect(canTransition("pending", "accepted")).toBe(true);
    expect(canTransition("rejected", "accepted")).toBe(false);
    expect(canTransition("accepted", "completed")).toBe(true);
  });
});
