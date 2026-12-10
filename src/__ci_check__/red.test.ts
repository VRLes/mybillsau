import { test, expect } from "vitest";
// Throwaway: proves CI goes red on a failing test (issue #37). Never merge.
test("deliberately fails", () => { expect(1).toBe(2); });
