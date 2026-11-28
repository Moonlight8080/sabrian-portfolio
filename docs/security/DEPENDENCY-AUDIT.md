# Dependency & Supply-Chain Security Audit

- **Package Manager:** `pnpm` v12.23.0
- **Lockfile:** `pnpm-lock.yaml` (committed for reproducible installs)
- **Audit Date:** 2026-11-26

---

## 1. Runtime Dependency Inventory (Minimal Footprint)

Only 7 carefully vetted, officially maintained runtime packages are installed:

| Package | Installed Version | Purpose |
|---|---|---|
| `next` | `16.4.6` | App Router framework (latest patched 16.x release) |
| `react` | `19.3.1` | Core UI runtime |
| `react-dom` | `19.3.1` | DOM renderer |
| `lucide-react` | `1.81.0` | Tree-shaken SVG icon primitives |
| `class-variance-authority` | `0.7.1` | Typed component variants (shadcn/ui foundation) |
| `clsx` | `2.1.1` | Conditional class concatenation |
| `tailwind-merge` | `3.7.1` | Safe Tailwind utility deduplication |

No unnecessary animation runtimes, ORM/database drivers, analytics SDKs, or unmaintained third-party wrappers were added.

---

## 2. Audit Execution Results

### Full Dependency Tree (`pnpm audit`)
```text
No known vulnerabilities found
```

### Production Dependencies Only (`pnpm audit --prod`)
```text
No known vulnerabilities found
```

### Supply-Chain Policy Check (`pnpm` v12)
```text
✓ Lockfile passes supply-chain policies (436/436 entries in 5.8s)
```

---

## 3. Maintenance Recommendations

- Always install dependencies with `pnpm install --frozen-lockfile` in CI/CD pipelines.
- Re-run `pnpm audit` before any deployment and after adding or upgrading packages.
- Keep `next`, `react`, and `react-dom` patched to the latest supported minor/patch releases.
