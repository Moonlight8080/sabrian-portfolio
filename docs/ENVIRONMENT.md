# Environment Variables — `sabrian-portfolio`

All environment variables are **optional**. The portfolio builds and runs cleanly with zero environment variables configured.

| Variable | Required | Purpose | Example |
| :--- | :--- | :--- | :--- |
| `VITE_SITE_URL` | No | Public production domain URL for future canonical/sitemap tooling | `https://sabrianeka.com` |
| `VITE_CONTACT_EMAIL` | No | Optional public contact email; when set, enables an additional "Open Email Draft" (`mailto:`) button in the Contact brief composer | `hello@example.com` |

## Security Note
- Any `VITE_*` variable is embedded into the public client bundle at build time.
- **Never** place secrets, private API keys, database URLs, or tokens in `VITE_*` variables or `.env` files.
- `.env` and `.env.local` are gitignored and must never be committed.
