import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  fetchGrades: vi.fn(),
  encryptText: vi.fn(),
  account: { guc_username: "student.test", last_synced_at: null as string | null },
  savedFields: [] as Record<string, unknown>[],
}));

vi.mock("@/server/guc.server", () => ({
  fetchGrades: state.fetchGrades,
  GucError: class GucError extends Error {},
}));

vi.mock("@/server/crypto.server", () => ({
  encryptText: state.encryptText,
  decryptText: vi.fn(),
  randomHex: vi.fn(),
}));

vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    from: (table: string) => {
      let mode = "select";
      const chain = {
        select: () => chain,
        update: (values: Record<string, unknown>) => {
          mode = "update";
          if (table === "guc_accounts") state.savedFields.push(values);
          return chain;
        },
        eq: () => chain,
        maybeSingle: async () => ({ data: state.account, error: null }),
        upsert: async () => ({ error: null }),
        then: (resolve: (value: unknown) => void) => {
          resolve(mode === "update" ? { error: null } : { data: [], error: null });
        },
      };
      return chain;
    },
  },
}));

import { updateGucPassword } from "@/server/sync.server";

beforeEach(() => {
  state.fetchGrades.mockReset();
  state.encryptText.mockReset().mockResolvedValue("encrypted-test-value");
  state.account = { guc_username: "student.test", last_synced_at: null };
  state.savedFields = [];
});

describe("GUC password updates", () => {
  it("does not replace the saved password when GUC rejects the new one", async () => {
    state.fetchGrades.mockRejectedValue(new Error("GUC rejected the username or password."));

    await expect(updateGucPassword("user-id", "new-test-password")).rejects.toThrow("GUC rejected");

    expect(state.savedFields).toHaveLength(0);
  });

  it("saves the replacement encrypted only after GUC accepts it", async () => {
    state.fetchGrades.mockResolvedValue([]);

    await updateGucPassword("user-id", "new-test-password");

    expect(state.fetchGrades).toHaveBeenCalledWith("student.test", "new-test-password");
    expect(state.encryptText).toHaveBeenCalledWith("new-test-password");
    expect(state.savedFields).toContainEqual(expect.objectContaining({ password_cipher: "encrypted-test-value" }));
  });
});