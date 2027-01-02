# Online Qwen integration (opt-in, Workers Free)

The live URL stays [JanMitra AI](https://janmitra-ai-platform.vercel.app/).
The existing deterministic eligibility engine, 174-scheme catalogue and local
retrieval fallback do not depend on the model.

This optional cloud provider uses Cloudflare-hosted **Qwen 3.8 27B**
(`@cf/qwen/qwen3.8-27b`), not the 1.7B GGUF installed on a laptop. It receives
only canonical reviewed public government-scheme passages, orders their short
indexes and returns them to the existing validation layer. Every displayed
localized passage and citation is preserved unchanged. It does not decide
eligibility, collect profiles or generate unverified facts.

## Activate only after confirming a no-charge Workers Free account

- Sign in to Cloudflare, verify the account is on **Workers Free** and that
  Workers AI access to the exact model is permitted within its no-charge daily
  quota. Do not upgrade, add payment methods, or buy credits.
- In the Workers AI dashboard, use the official REST API setup and create a
  narrowly scoped account token with Workers AI Read (invocation permission). Use the account ID
  and token only as secret configuration in the existing Render backend,
  never in frontend code, source control, or chat.
- Add these backend environment variables via the Render dashboard:

  ```text
  JANMITRA_MAIN_RAG_PROVIDER=cloudflare
  JANMITRA_CLOUDFLARE_ACCOUNT_ID=<actual account ID>
  JANMITRA_CLOUDFLARE_API_TOKEN=<secret Workers AI token>
  JANMITRA_CLOUDFLARE_FREE_PLAN_CONFIRMED=1
  JANMITRA_MAIN_RAG_ENABLED=1
  JANMITRA_MAIN_RAG_PUBLIC_CLOUDFLARE=1
  JANMITRA_MAIN_RAG_MAX_CALLS=20
  JANMITRA_BEDROCK_ENABLED=0
  JANMITRA_POLLY_ENABLED=0
  JANMITRA_EVIDENCE_GENERATION_ENABLED=0
  JANMITRA_RECOMMENDATION_GENERATION_ENABLED=0
  ```

  Public Qwen requests are enabled only when the explicit frontend button sends
  the opt-in header and the backend has all required settings. The application
  permits at most 20 attempts per backend process; this is not a durable
  billing cap. The provider's Workers Free plan and no-charge limit are the
  cost boundary. Qwen uses non-thinking mode for bounded evidence ordering. Responses with unexpected models, omissions, duplicated
  indexes, invalid JSON, network errors or quota exhaustion fall back to
  unchanged retrieval. No paid retries or alternate paid provider.

## Verify actual cloud inference (only after account activation)

The ordinary live-release verifier performs retrieval requests without any
model opt-in, preserving its no-model-call guarantee. For a deliberate live
Qwen test, run the following using an actual **confirmed free account**:

```bash
python scripts/verify_cloud_qwen.py
```

The dedicated verifier sends at most three synthetic, public scheme-only
requests (one per language). It requires `model_selected` with the actual
Cloudflare Qwen model label, complete official citations and exact source
texts. A retrieval fallback is not an inference pass. The user can then open
the current website, enter a fictional profile and select the source-backed
recommendation overview. A successful model response is visibly labelled
Qwen 3.8 27B (Cloudflare). If Render has slept, warm it up first; ordinary
local evidence shows immediately even while the backend wakes.

Official documentation:
- https://developers.cloudflare.com/workers-ai/get-started/rest-api/
- https://developers.cloudflare.com/workers-ai/models/qwen3.8-27b/
- https://developers.cloudflare.com/workers-ai/platform/pricing/

Rollback: disable JANMITRA_MAIN_RAG_PUBLIC_CLOUDFLARE and
JANMITRA_MAIN_RAG_ENABLED. Retrieval continues on the same site. Revoke the
Workers AI token if it is no longer required.
