# Mobile AGENTS.md

- Follow root `AGENTS.md`.
- Use Expo Router and strict TypeScript.
- Keep domain logic in feature/domain services, not screens.
- TanStack Query handles server state; Zustand handles lightweight UI/session state.
- Persist user actions locally before network sync.
- Do not expose hidden answer keys during exam-mode rendering.
- Implement loading, error, offline, and accessibility states.
- Use shared design tokens.
- Test major flows on Android emulator and a physical device.
- Never call OpenAI, service-role operations, or billing webhooks directly.
