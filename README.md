# JanMitra AI

**Voice-first, source-grounded discovery of government welfare schemes in India.**

JanMitra AI is a multilingual final-year project and welfare-scheme navigation prototype. It helps people discover potentially relevant government schemes, understand the eligibility conditions and documents, and find the official application route in English, Tamil or Hindi.

[Live demo](https://janmitra-ai-platform.vercel.app/) · [Public API health](https://janmitra-backend.onrender.com/health) · [Live knowledge-base status](https://janmitra-backend.onrender.com/knowledge-base-status) · [College demo rehearsal](DEMO_REHEARSAL.md)

> **Not a government service.** JanMitra offers preliminary screening, not government approval. It does not authenticate government records, submit applications, or guarantee benefits or availability. Always confirm the current requirements with the relevant department, official portal or institution.

## Current coverage

Audited catalogue and knowledge-base snapshot, 31 December 2026:

| Feature | Coverage |
| --- | ---: |
| Reviewed scheme records | 174 |
| Personalized preliminary screening | 165 (94.8%) |
| Discovery-only schemes with official guidance | 9 |
| Reviewed official-source evidence passages | 859 |
| Schemes with evidence | 174/174 |
| Occupation paths | 12 |
| Languages | English, Tamil, Hindi |
| Scheme-specific written application and document guidance | 174/174 |
| Published official document lists (scope/date may vary) | 124 |
| Partial or provider-specific document guidance | 50 |
| Schemes with direct official media links | 14 |
| Schemes with a relevant official application/registration tutorial | 13 |
| Schemes using written/audio tutorial fallback | 161 |
| Schemes with official visual assets | 58 |
| Schemes without a verified reusable visual | 116 |

The catalogue covers central schemes, states and union territories, with particular depth in Tamil Nadu. It separates current programme information from current application windows; a running scheme does not establish that applications are presently open. Document counts distinguish published lists from partial guidance rather than implying every department has a universal checklist.

[Official photo audit](PHOTO_AUDIT.md) and its [140-record audit data](audits/official-photo-2026-12-31.json) and [119-record second-source audit](audits/official-photo-second-pass-2026-12-31.json) explain the 24 new visuals and remaining text-only cards.

Run `node scripts/audit_coverage.cjs` for the exact checkout's current numbers and per-scheme limitations; add `--json` for machine-readable results. [Official video audit](VIDEO_AUDIT.md) and its [174-record audit data](audits/official-video-2026-12-31.json) distinguish application tutorials, related prerequisites, portal references and fallback guidance.

## What citizens can do

- Choose English, Tamil or Hindi; enter a profile by voice or through a progressive three-step manual form (basic details, relevant optional questions and review).
- Correct recognized speech before proceeding. Name is optional; student/occupation words do not determine gender, and ambiguous fields are left unanswered.
- Screen a confirmed profile against reviewed state, occupation and scheme-specific conditions. The 12 occupation paths include farmer, student, unemployed, self-employed, business owner, entrepreneur, private employee, government employee, daily-wage worker, homemaker, retired and other.
- Browse and search the catalogue separately, and open **Check My Eligibility** inside a supported individual scheme. Reuse confirmed profile data while asking only missing scheme-specific information, even if the primary occupation normally hides those fields. Do not force users to change their occupation.
- Review matched criteria, unmatched criteria, missing information and official verification requirements. An unknown answer is never treated as a positive match.
- Read and listen to scheme-specific eligibility, required documents and how-to-apply guidance; print a document/application checklist without personal identifiers. Accepted document lists are tied to official sources. Where incomplete, JanMitra identifies the appropriate office, institution, bank or portal rather than directing everyone to a CSC.
- Watch verified government-published tutorials through explicitly opened official players or links. When an official application video cannot be verified, see the written guide and listen to supported audio instead.
- Save schemes and manually track application preparation/status. Use the official service-centre finder or published deadline guidance when available.
- Explore source-attributed official scheme visuals: large uncropped banners are displayed below recommendation titles, with publisher credit and the separate official scheme website link. Government form previews are compact and can be expanded. The image registry records provenance; a missing image does not prevent reading the guide or following the official website. Stock or generated images are not presented as official photos.

## Architecture

```mermaid
flowchart TD
    A["Voice or manual intake (EN / TA / HI)"] --> B["Confirmed structured profile"]
    B --> C["State and occupation relevance retrieval"]
    C --> D["Deterministic eligibility screening"]
    D --> E["Matched / missing / official verification"]
    E --> F["Source-backed recommended scheme cards"]
    F --> G["Scheme-specific eligibility and application guide"]
    F --> H["Reviewed official passages retrieved from knowledge base"]
    H --> I["Explicit free Cloudflare Qwen evidence ordering (or local model)"]
    H --> J["Immediate retrieval fallback"]
    I --> K["Validate all evidence IDs; render original passages"]
    I --> J
```

### Components

| Layer | Implementation |
| --- | --- |
| Web client | HTML, CSS, JavaScript, accessible multilingual interface |
| Voice | Browser speech recognition, manual fallback, bundled Tamil recordings and compatible device read-aloud |
| Profile and rules | Confirmed user inputs, deterministic JavaScript screening, consistent follow-up filtering |
| Knowledge base | Curated JavaScript/JSON evidence index with source URLs, source sections, review dates, topics and English/Tamil/Hindi summaries |
| Backend | Python, FastAPI, Pydantic, Uvicorn |
| Model providers | Live Cloudflare Workers AI Qwen 3.8 27B; optional local Qwen3-1.7B through llama.cpp; historical AWS Bedrock Meta Llama integration |
| Deployment | GitHub source, Vercel frontend, Render FastAPI backend and free Cloudflare Workers AI inference |
| Verification | Node.js tests, Python unittest, Playwright/Chromium browser regression suites |

The profile stays in the browser. State/occupation retrieval prioritizes relevant candidates; every screenable candidate is still checked by the deterministic rules. The 9 discovery-only records remain available in the catalogue without an automatic eligibility decision. These include programmes dependent on official rosters, medical or emergency assessment, an expired/historical route, or unresolved official conditions. Emergency services direct users to care rather than a lengthy eligibility questionnaire.

Relevant source facts appear in the main recommendation cards and guides; retrieval is not limited to the sidebar assistant. The knowledge base is a curated official-source index with reviewed multilingual summaries, not a vector database, a collection of unprocessed PDFs, or an unrestricted live web search.

### Exactly what the AI currently does

| Mode | Status |
| --- | --- |
| Public website / Render | **Live model-assisted RAG verified 2 January 2027.** The explicit Source-backed recommendation overview invokes Cloudflare Qwen 3.8 27B (Workers Free); default results and fallback are deterministic retrieval. |
| Local model-assisted RAG | **Tested** on an actual Windows CPU laptop with Qwen3-1.7B Q8_0 GGUF via the portable llama.cpp runtime. The model orders evidence rather than authoring unrestricted claims. |
| Original AWS prototype | Amazon Bedrock Meta Llama 3 8B Instruct integration is present (`meta.llama3-8b-instruct-v1:0` for the native invocation path). Live activation requires an active AWS account, valid credentials, supported account/region model access and cost authorization. It is not currently enabled on the public deployment. |

The optional main recommendation model receives only a bounded batch of already selected scheme IDs and the retrieved official evidence, never the applicant profile. It must return a valid ordering of all retrieved evidence IDs exactly once, in the correct scheme. The original cited passage text is rendered unchanged. Missing IDs, duplicates, unknown IDs or provider failure fall back to deterministic retrieval. This protects the rule decision, but does **not** make every underlying rule or source infallible.

`llama.cpp` is an inference runtime, not the Qwen model itself. The original Meta Llama integration and later local Qwen demo are separate. Neither OpenAI nor Gemini is required by this repository. No paid model calls are made by the default demo, public retrieval or automated test suite.

### Repository map

```text
frontend/
  index.html, app.js, i18n.js       UI, profile flow, languages and media
  schemes.js, scheme-expansion.js  reviewed catalogue and criteria
  eligibility.js, scheme-check.js  rule and scheme-specific screening
  evidence-index.js                multilingual official evidence index
  recommendation-retrieval.js      source retrieval/ranking
  scheme-guides.js                 documents and application routes
  scheme-images.js, assets/        source-backed imagery and bundled audio
  citizen-dashboard.js              saved schemes and preparation tools
backend/
  app.py                           FastAPI and optional Bedrock routes
  evidence.py, main_rag.py         backend evidence and validated ordering
  local_rag.py                     optional local Qwen path
scripts/                           launchers, coverage, release verification
tests/                             rule, API, privacy, voice and UI tests
audits/                            source audit records
```

## Run locally

### Browser-only demo (recommended for an offline rehearsal)

Clone the entire repository, not just the HTML file. Requires Python 3 and a modern browser; no AWS account or external Python dependency is needed for this static mode.

```bash
git clone https://github.com/kadaroli-A/janmitra-ai-platform.git
cd janmitra-ai-platform
python scripts/run_demo.py
```

Windows: double-click `START_JANMITRA.cmd`. Open [http://127.0.0.1:5500/](http://127.0.0.1:5500/) and keep the terminal open. If port 5500 is occupied, use `python scripts/run_demo.py --port 5501`; `--no-browser` prevents automatic opening. This serves the frontend directory only on loopback. The manual profile, rule screening, catalogue and bundled text/audio work locally after files are present; device speech capture/read-aloud and official external media may depend on browser support or internet access. Try a fictional applicant, not real private details.

### Backend (optional, retrieval-only by default)

```bash
python -m venv .venv
# Activate .venv using the command for your operating system.
python -m pip install -r backend/requirements.txt
python -m uvicorn backend.app:app --host 127.0.0.1 --port 8000
```

Default endpoints:

| Endpoint | Purpose |
| --- | --- |
| `GET /health` | API readiness |
| `GET /knowledge-base-status` | Corpus count and review status |
| `POST /evidence-answer` | Reviewed passages selected by scheme ID, topic and language |
| `POST /recommendation-evidence` | Source-backed evidence for one scheme ID and locale |
| `POST /main-recommendations` | Bounded main-recommendation evidence overview (up to three indexed schemes in public retrieval) |

The static browser can use its offline bundled evidence if the backend is unavailable. Optional `POST /ask-ai` and Polly support are retained for explicitly authorized integration; they do not calculate eligibility.

### Optional local model demo (no paid cloud inference)

1. Use a compatible Windows x86-64 laptop with 64-bit Python 3.11/3.12 and sufficient disk space. While online, double-click `PREPARE_JANMITRA_LOCAL_RAG.cmd` once. It creates a dedicated environment, obtains the checksum-pinned portable llama.cpp CPU runtime and downloads the approved Qwen3-1.7B Q8_0 GGUF (~1.8 GB, not stored in GitHub). It runs the real-model verifier. See [official Qwen model repository](https://huggingface.co/Qwen/Qwen3-1.7B-GGUF).
2. Once setup and the local model preflight pass, run `START_JANMITRA_LOCAL_RAG.cmd` (or `python scripts/run_local_rag.py`). The launcher binds the frontend to 127.0.0.1:5500 and backend to 127.0.0.1:8000. It disables AWS/Polly and prints a temporary local-only demo key.
3. Open `http://127.0.0.1:5500/?localRag=1`; make a synthetic profile, then explicitly request the **Source-backed recommendation overview** on the main results page using that one-request key. The laptop path bounds model inference to one scheme, leaving all other recommendations available. CPU startup and inference may take time.
4. To reproduce the three-language local model check after installation, run `python scripts/verify_local_rag.py`. The verifier blocks AWS and checks exact reviewed evidence sets. For manual model setup on a compatible Python 3.12 environment, install the backend requirements, then `python -m pip install --only-binary=:all: --extra-index-url https://abetlen.github.io/llama-cpp-python/whl/cpu -r backend/requirements-local-llm.txt` and run `python scripts/setup_local_model.py --download`. If unavailable, use the browser-only launcher, not a paid fallback.

The local model's successful earlier Windows rehearsal does not verify the latest checkout on an unavailable laptop, nor mean the public Render endpoint performs generation. The hosted frontend is the separate phone/demo path. Do not expose the loopback demo key or publish the model credentials.

### Optional AWS Bedrock activation (deliberately disabled)

Do not activate live generation without verified active AWS credentials and explicit budget approval. The original native invocation path expects the Meta Llama prompt/response format; `AWS_REGION` and `JANMITRA_MODEL_ID` configure it. The optional main recommendation route uses Bedrock Converse, requires separately set `JANMITRA_MAIN_RAG_ENABLED=1`, a supported account-authorized `JANMITRA_MAIN_RAG_MODEL_ID`, and a strong server-side `JANMITRA_MAIN_RAG_TOKEN`. The process attempt cap is not a billing guarantee. Use least-privilege AWS permissions, server-only secrets, protected endpoints and cost limits. The model ID's availability must be rechecked with the active account.

The explicit provider checks `python -m backend.test_bedrock --allow-metered` and `python -m backend.test_polly --allow-metered` can make paid requests; do not include them in normal verification. No working live Bedrock invocation is asserted here.

## Optional online Qwen (Workers Free)

The public deployment is connected to a verified Workers Free account. On the results page select **Get recommendation overview**. A successful response displays **AI-organized official evidence · unchanged text · Qwen 3.8 27B (Cloudflare)**. Actual model inference and exact official citations were verified in English, Tamil and Hindi on 2 January 2027. The existing URL is unchanged and does not depend on a laptop or AWS. The provider’s free daily allocation and a bounded per-process attempt ceiling limit usage; a timeout, quota limit or invalid response leaves the normal verified retrieval guidance available. No payment method or paid plan was enabled. See [Cloud Qwen setup and verification](CLOUD_QWEN_SETUP.md).

## Test and verify

With Python 3, Node.js and the backend dependencies installed:

```bash
python -m pip install -r backend/requirements.txt httpx playwright
python -m playwright install chromium
node --test tests/*.test.cjs
python -m unittest discover -s tests -v
python scripts/verify_release.py
```

The release verifier launches a local server and browser, blocks paid generation, and exits nonzero for any failed or missing check. Pass `--chromium /path/to/chromium` when using an installed Chromium binary; `--logic-only` deliberately reports partial verification (exit 2), not a release pass. JavaScript and Python tests run without contacting metered providers. Browser suites use synthetic profiles and locally controlled speech events.

**2 January 2027 cloud verification:** 253 automated logic checks passed (196 JS + 57 Python), 19/19 browser suites passed, 13 exact frontend assets and 234 live retrieval queries passed. Actual Cloudflare Qwen 3.8 27B inference passed in all three languages with 6/6 exact citations each; the live website displayed the Qwen label and official citations for a synthetic Tamil Nadu student. The earlier Windows checkout was synchronized before this cloud update. See [final verification report](FINAL_VERIFICATION.md) for full results and remaining device checks.

Last fully verified UI/card release: 247 automated JS/Python tests and 19 browser suites passed; the subsequent larger language-button change passed all 18 language/viewport browser flows and exact live assets. Real Android Tamil voice intake and playback were confirmed for a tested student journey. Physical microphone recognition, individual external video playback, physical Windows model rerun, PDF appearance and screen-reader behavior still deserve the device-specific checks in [DEMO_REHEARSAL.md](DEMO_REHEARSAL.md).

To check current coverage and the public retrieval backend (no account secrets or model token):

```bash
node scripts/audit_coverage.cjs
node scripts/audit_coverage.cjs --json
python scripts/verify_live_release.py
```

The public release verifier checks deployed asset bytes, knowledge-base counts and exact reviewed sources from public scheme queries. It expects the local files to match the published deployment. An independent media availability check is not a guarantee of actual video playback.

## Privacy and scope

- Profile answers and eligibility calculations remain on-device. Explicit public evidence requests send only scheme IDs, topic (where applicable) and language; no full profile is passed to a model.
- The browser's speech recognition may use its configured speech service. Manual input is always available. Bundled Tamil prompts have alternate recorded voices; other narration may depend on the device's language voice.
- Do not enter Aadhaar numbers, bank details, passwords or actual financial/identity documents. Saved schemes and manual preparation states are local; nothing is submitted to government systems. Clear/restart removes the active profile, chat and guide reviews.
- Official sites and media open externally. Video loading is opt-in, and written/audio instructions stay usable if media is not playable. Official visuals retain source attribution; an official URL alone is not permission to reuse a third-party image.
- Scheme criteria, income limits, documentation, dates and availability change. The official evidence review date is not a guarantee of current open applications. The 9 discovery-only cases are deliberately not forced into automated screening.
- JanMitra is not a medical, legal or government eligibility authority. Do not delay emergency services while checking a scheme.
- Never commit API keys, tokens, credentials, applicant data or local model weights. Public retrieval costs no model inference; reactivation of a cloud LLM is separate from the tested local model.

## Acknowledgements

Government departments, state portals, district administrations and central-government publishers are credited with the exact source links and relevant source sections in the catalogue, evidence index, guide and image registries. [myScheme](https://www.myscheme.gov.in/) is linked as an external official directory, not bulk-imported into the recommendation engine. JanMitra AI was developed as a voice-first welfare discovery prototype and recognized in the AWS AI for Bharat Hackathon 2026 certified prototype programme.
