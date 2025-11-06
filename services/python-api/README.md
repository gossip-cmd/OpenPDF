# Python API (FastAPI)

## Run (dev)
1. Create venv and install deps:
   - Windows (PowerShell)
     ```powershell
     python -m venv .venv
     .\\.venv\\Scripts\\Activate.ps1
     pip install -r requirements.txt
     ```
2. Copy `.env.sample` to `.env` and adjust as needed
3. Start server:
   ```bash
   uvicorn src.main:app --reload --port 7862
   ```

## Endpoints
- `GET /health` → `{ status: "ok" }`

## Notes
- 默认离线模式，配置通过 `.env` 控制并发/超时。
- 与 Viewer 的最小契约后续在 M1 内按需扩展。

