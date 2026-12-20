# Changelog

## 0.3.0-beta.4

- Report a missing receipt as an unknown outcome. Check provider history before retrying.
- Pin new Claude local and wrap installs to the selected adapter version. Recognize pinned entries during verification.

## 0.3.0-beta.3

- Match public source to the previously published receipt-containment and conservative action-classification fixes.
- Require explicit workspace and loopback configuration for local status probing.
- Hold chat forwarding until a supported workspace-scoped authentication handoff exists. Advisory receipt tools remain available.
- Remove the retired hosted endpoint from the server manifest.
- Add synthetic authorization regressions and read-only CI.
