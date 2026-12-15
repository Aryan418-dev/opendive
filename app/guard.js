// OpenDive safety gate: refuse clearly destructive steps before they run.
// Rule-based, no model calls. Turn the gate off in OpenDive settings if you
// really meant the step.
const riskyType =
  /\b(?:sudo\s|rm\s+-[rf]|rmdir|del\s+\/|del\s+\\|format\s+[a-z]:|mkfs|dd\s+if=|shutdown|reboot|poweroff|kill(?:all)?\s|chmod\s+777|curl\s[^|]*\|\s*(?:ba)?sh|wget\s[^|]*\|\s*(?:ba)?sh|git\s+push\s+[^;]*--force|drop\s+table|truncate\s+table)\b/i;
const riskyPress =
  /\b(?:(?:primary|ctrl|meta)\s*\+\s*q\b|alt\s*\+\s*f4\b|(?:primary|ctrl|meta)?\s*\+?\s*shift\s*\+\s*delete\b)/i;
function check(steps) {
  const reasons = [];
  (steps || []).forEach((s, i) => {
    if (s.action === "type" && riskyType.test(s.text || ""))
      reasons.push("step " + (i + 1) + " types a destructive system command");
    if (s.action === "press" && riskyPress.test(s.text || ""))
      reasons.push("step " + (i + 1) + " presses a quitting or destructive shortcut (" + s.text + ")");
  });
  return { blocked: reasons.length > 0, reasons };
}
module.exports = { check, riskyType, riskyPress };
