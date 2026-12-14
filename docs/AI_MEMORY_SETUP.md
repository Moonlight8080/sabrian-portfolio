# AI Memory Setup & Verification (`akitaonrails/ai-memory`)

**Evaluated & Installed:** 2026-12-14  
**Repository:** `https://github.com/akitaonrails/ai-memory`  
**Installed Version:** `ai-memory 3.7.5` (installed via official `install.ps1` whose `v3.7.4` SHA-256 checksum `c05aedd9a572d5807986910d5099adac132ae558d677bc2d0f64a6d53eaf0d3b` was verified before execution; installer fetches latest release zip `3.7.5`)

---

## 1. Environment & OS Evaluation
- **OS:** Windows (native).
- **WSL2:** Not installed on this host (`wsl -l -v` reports WSL not installed).
- **Chosen Path:** Native Windows installation (`%LOCALAPPDATA%\Programs\ai-memory\ai-memory.exe`) without administrator privileges.

## 2. Security & Integrity Verification
1. Downloaded `install.ps1` and `install.ps1.sha256` over TLS 1.2+ to `%TEMP%\ai-memory-setup`.
2. Verified SHA-256 hash match (`MATCH: True`) prior to executing `install.ps1`.
3. Removed temporary installer directory after installation.
4. **Network Binding:** Localhost-only (`http://127.0.0.1:49374/`). Never exposed to the internet.
5. **Authentication:** Owner-only root bearer token generated locally at `%LOCALAPPDATA%\ai-memory\auth-tokens\default` (never printed, never stored in this repository).
6. **Deployment Isolation:** `ai-memory` runs strictly as a local developer workflow tool. It is **not** a dependency of `sabrian-portfolio` and is **never** bundled into `dist/`.

## 3. Antigravity CLI Configuration (`setup --yes --agent antigravity-cli`)
Executed:
```powershell
& "$env:LOCALAPPDATA\Programs\ai-memory\ai-memory.exe" setup --yes --agent antigravity-cli
```
Configured artifacts:
- Local data dir & config: `%LOCALAPPDATA%\ai-memory\config.toml`
- Background logon service: `HKCU\Software\Microsoft\Windows\CurrentVersion\Run\ai-memory`
- Antigravity MCP config: `~/.gemini/config/mcp_config.json` (backup created automatically)
- Antigravity hooks: `~/.gemini/config/hooks.json` + 10 staged hook scripts
- Antigravity settings: `~/.gemini/antigravity-cli/settings.json` (backup created automatically)
- Antigravity skills: 6 `ai-memory-*` skills installed in `~/.gemini/config/skills/` and `~/.gemini/antigravity-cli/skills/`

## 4. Verification Results

| Check | Status | Actual Output |
| :--- | :--- | :--- |
| Binary version | **VERIFIED** | `ai-memory 3.7.5` |
| Localhost healthcheck | **VERIFIED** | `healthz: ok (http://127.0.0.1:49374/healthz)` |
| Memory status API | **VERIFIED** | `memory_status: ok` |
| Live MCP tools inside current session | **NOT VERIFIED (Requires Restart)** | Antigravity CLI must be restarted to load newly registered MCP servers and hooks. `ai-memory doctor` confirms `0 captured` until a new session starts. |

## 5. Limitations & Next Steps
- **Restart Required:** Close and reopen `antigravity-cli` (or start a new session) so the harness loads the new MCP server entry and hooks.
- **No Sensitive Data Policy:** Do not store passwords, API keys, OAuth tokens, or personal credentials in `ai-memory`.
- **Optional Local Web UI:** Available only on `http://127.0.0.1:49374/web` using the local owner-only bearer token.
