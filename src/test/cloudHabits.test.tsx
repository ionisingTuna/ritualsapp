import { renderHook, act, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";

const state = vi.hoisted(() => ({
  user: null as { id: string } | null,
  calls: [] as { table: string; op: string; args: unknown[] }[],
  rows: {} as Record<string, unknown[]>,
}));

vi.mock("@/context/AuthContext", () => ({ useAuth: () => ({ user: state.user }) }));
vi.mock("@/components/ui/use-toast", () => ({ toast: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: (table: string) => {
      let range: [number, number] | null = null;
      const builder: Record<string, unknown> = {};
      for (const op of ["select", "insert", "delete", "eq", "order", "single"]) {
        builder[op] = (...args: unknown[]) => {
          state.calls.push({ table, op, args });
          return builder;
        };
      }
      builder.range = (from: number, to: number) => {
        range = [from, to];
        return builder;
      };
      builder.then = (resolve: (v: unknown) => void) => {
        const all = state.rows[table] ?? [];
        resolve({ data: range ? all.slice(range[0], range[1] + 1) : all, error: null });
      };
      return builder;
    },
  },
}));

import { useHabitOperations } from "@/hooks/useHabitOperations";
import { useFetchHabits } from "@/hooks/useFetchHabits";
import { getToday } from "@/utils/habitUtils";

const habit = { id: "h1", label: "Read", frequency: { target: 1, period: "day" as const }, completed: {}, created: "2026-01-01" };

beforeEach(() => {
  state.user = null;
  state.calls = [];
  state.rows = {};
});

describe("signed-in habits", () => {
  it("saves today's check-off after the account loads later than the first render", async () => {
    const noop = async () => {};
    const { result, rerender } = renderHook(({ habits }) => useHabitOperations(habits, noop, noop), {
      initialProps: { habits: [] as (typeof habit)[] },
    });
    state.user = { id: "u1" };
    rerender({ habits: [habit] });

    await act(async () => {
      await result.current.toggleHabitCompletion("h1");
    });

    const insert = state.calls.find((c) => c.table === "habit_completions" && c.op === "insert");
    expect(insert?.args[0]).toEqual({ habit_id: "h1", completed_date: getToday(), user_id: "u1" });
  });

  it("loads check-offs from past days, not only today", async () => {
    state.user = { id: "u1" };
    state.rows = {
      habits: [{ id: "h1", label: "Read", target_frequency: 1, frequency_period: "day", created_at: "2026-01-01" }],
      habit_completions: [
        { habit_id: "h1", completed_date: getToday() },
        { habit_id: "h1", completed_date: "2026-03-05" },
      ],
    };
    const { result } = renderHook(() => useFetchHabits());

    await waitFor(() => expect(result.current.habits).toHaveLength(1));
    expect(result.current.habits[0].completed).toEqual({ [getToday()]: true, "2026-03-05": true });
  });
});
