import os
from fastapi import FastAPI
from fastapi import HTTPException
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
import httpx
from fastapi.responses import StreamingResponse
from urllib.parse import urlparse


load_dotenv()

app = FastAPI(title="OpenPDF API", version="0.1.0")


@app.get("/health")
def health():
    return JSONResponse({"status": "ok", "offline": os.getenv("OFFLINE_MODE", "true")})


@app.get("/api/pdf/{doc_id}/meta")
def pdf_meta(doc_id: str):
    # 占位实现：返回示例元数据；后续接入真实解析
    if not doc_id:
        raise HTTPException(status_code=400, detail="doc_id required")
    return JSONResponse({
        "docId": doc_id,
        "pages": None,
        "sizeBytes": None,
        "title": None
    })


@app.get("/api/fetch")
def fetch_pdf(url: str):
    # 简单远程代理：仅允许 http/https 并返回上游的字节流
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https"):
        raise HTTPException(status_code=400, detail="only http/https allowed")

    try:
        with httpx.stream("GET", url, timeout=20.0, follow_redirects=True) as resp:
            resp.raise_for_status()
            content_type = resp.headers.get("content-type", "application/pdf")
            return StreamingResponse(resp.iter_bytes(), media_type=content_type)
    except httpx.HTTPError as e:
        raise HTTPException(status_code=502, detail=f"upstream error: {e}")

