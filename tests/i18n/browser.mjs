// Compatibility entry point; Lote 03 integrated QA supersedes draft-only checks.
import "../../content/__tests__/register.mjs";
await import("../integration/browser.mjs");
