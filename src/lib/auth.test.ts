import { describe, expect, it } from "vitest";
import { authenticate, dashboardFor, DEMO_USERS, MSG_DUPLICATE, validateRegister } from "./auth";

describe("auth rules", () => {
  it("rejects test@petcare.com as already registered", () => {
    const e = validateRegister(DEMO_USERS, { email: "test@petcare.com", password: "abcdef", role: "owner" });
    expect(e.form).toBe(MSG_DUPLICATE);
  });
  it("flags all empty fields", () => {
    const e = validateRegister(DEMO_USERS, { email: "", password: "", role: "" });
    expect(Object.keys(e).sort()).toEqual(["email", "password", "role"]);
  });
  it("rejects wrong password", () => {
    expect(authenticate(DEMO_USERS, "test@petcare.com", "wrong")).toBeNull();
  });
  it("routes each role to its own dashboard", () => {
    expect(dashboardFor(authenticate(DEMO_USERS, "proveedor@petcare.com", "123456")!.role)).toBe("/provider");
    expect(dashboardFor("owner")).toBe("/owner");
  });
});
