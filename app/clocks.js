// OpenDive timing clocks: how long every action plan takes, step by step.
const now = () => performance.now();
const history = [];
let open = null;
function begin(actions) {
  if (open) {
    open.ended = now();
    open.error = "interrupted";
    open = null;
  }
  open = { actions, started: now(), laps: [], ended: null, error: null };
  history.push(open);
  if (history.length > 100) history.shift();
  return {
    lap(action) {
      if (open)
        open.laps.push({ action, at: +(now() - open.started).toFixed(1) });
    },
    end() {
      if (open) {
        open.ended = now();
        open = null;
      }
    },
    fail(e) {
      if (open) {
        open.ended = now();
        open.error = String((e && e.message) || e);
        open = null;
      }
    },
  };
}
function stats() {
  return history.slice(-20).map((s) => ({
    actions: (s.actions || []).length,
    total_ms: s.ended ? +(s.ended - s.started).toFixed(1) : null,
    per_step_ms: s.laps,
    error: s.error,
  }));
}
module.exports = { begin, stats, now };
