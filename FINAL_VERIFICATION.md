# JanMitra AI final verification - 2 January 2027

Runtime source revision: `4da94707ea87273ac7756d00ce10c893952d6ee7`. The Windows checkout was fast-forwarded to the exact GitHub release. All checks used synthetic profiles and no paid model calls.

## Verification results

| Verification | Result | Environment |
| --- | --- | --- |
| JavaScript regression | 196/196 passed | Windows laptop |
| Python regression | 52/52 passed | Windows laptop |
| Complete browser suite | 19/19 passed | Fresh Linux checkout, headless Chromium |
| Responsive and multilingual layout | 18/18 combinations passed (320, 360, 390, 430, 768, 1280 px x 3 languages) | Linux |
| Public frontend exact deployed assets | 13/13 matched committed Git blobs | Live Vercel |
| Public source retrieval and main recommendation overview | 234/234 checks passed (77 preferred queries + 1 overview per language) | Live Render |
| Public evidence corpus | 174 schemes, 859 passages, latest review 2026-12-31 | Live Render |
| Local model-assisted retrieval | 3/3 actual inference requests; 6 reviewed citations per language preserved exactly | Linux, pinned Qwen3-1.7B Q8_0 with llama-cpp-python |
| Tamil recorded audio, stop/replay, mocked speech events, profile/intake and source-backed guides | Passed in full browser suite | Linux |
| Windows real model and full browser suite today | Incomplete: memory pressure / browser paging-file error; model timed out and correctly fell back to retrieval | Windows laptop |

The initial exact-file public verifier encountered a Windows CRLF checkout transformation. Repeating it against the exact committed Git blob bytes confirmed all 13 deployed assets; this was a verification environment issue, not a live asset mismatch.

## Real local model inference

The official pinned 1.8 GB model was freshly downloaded and independently SHA-256 verified in temporary cloud storage. The actual model organized reviewed PM Vishwakarma passages in all three languages; the authoritative validator preserved every source exactly. No AWS calls were permitted.

| Language | Mode | Exact citations | Result |
| --- | --- | --- | --- |
| English | model_selected | 6/6 | PASS |
| Tamil | model_selected | 6/6 | PASS |
| Hindi | model_selected | 6/6 | PASS |

This is local CPU inference in a Linux test environment, not cloud LLM inference in the public service. The Windows Qwen model and launcher are installed; a new Windows CPU run was interrupted by the available-memory limit. Earlier Windows real-model verification passed, but the fresh run should be repeated when sufficient memory is available. The retrieval-only browser demo does not need a model.

## Functional scope and limitations

- 174 schemes; 165 support verified preliminary eligibility screening; 9 are discovery-only with scheme-specific reasons.
- 859 source passages; 3 supported languages; 12 occupation paths. The deterministic eligibility engine decides preliminary matches; retrieved official evidence grounds the guidance. Model inference is optional.
- All 174 schemes were audited for official videos; real media is used when verified, otherwise written/voice guidance. 58 verified official visuals. Scheme-specific and partial document guidance must not be represented as a complete official checklist where sources are unavailable.
- Actual Android Tamil voice intake/playback was confirmed on 31 December. Browser suites verify real bundled media playback and simulated microphone events, not physical laptop microphone capture or speaker/printer quality.
- The physical Windows laptop had less than 1 GB free RAM, and Chrome reported a paging-file shortage. Do not close other user applications or change system memory settings automatically. Free memory before launching the optional local model and repeat the Windows real-device voice check when possible.
- AWS Bedrock is an optional historical integration; the public deployment at the time of the earlier verification was retrieval-only (superseded by the cloud Qwen verification below). No active AWS subscription or paid calls are required for the static offline demo or local Qwen mode. Government eligibility approval and external media availability are not guaranteed.

See [README](README.md), [demo rehearsal](DEMO_REHEARSAL.md), [photo audit](PHOTO_AUDIT.md), and [video audit](VIDEO_AUDIT.md).
## Windows device follow-up (2 January 2027)

The synchronized local JanMitra frontend opened on the physical Windows browser and served the bundled Tamil welcome MP3 (HTTP 200); the interface showed narration active then returned to idle. A local, two-second Windows hardware diagnostic confirmed one input and one output device, successful default-output playback and 64,000 bytes of non-silent microphone PCM. No raw microphone audio was saved or shared; volume and preferences were unchanged. This verifies device availability, actual input data and application playback, not a human-spoken end-to-end speech-recognition accuracy test or subjective speaker quality. Android Tamil speech recognition and playback were user-confirmed earlier.

After stopping temporary project test servers and closing the temporary browser tab, available physical memory was approximately 411 MiB and available virtual memory approximately 1.07 GiB. A second Windows Qwen inference attempt would risk another paging failure, so it was not started. Save and close unnecessary applications, then rerun the installed local model verifier. The fresh Linux model passed all three languages and the Windows retrieval fallback remains working.

## Public Cloudflare Qwen inference verification — 2 January 2027

Runtime revision: `85e7e40f3c30b0123dfdee95b5f10cdffb0ff2cb`. The Vercel URL remains unchanged and no laptop or AWS account is required for this mode.

- Workers Free active, no payment method on file, narrowly scoped account Workers AI Read token stored only in Render secret environment configuration.
- 196 JavaScript logic checks, 57 Python checks and 19 browser regression suites passed for the cloud adapter; all 57 Python checks reran after the final response-schema change.
- 13/13 exact deployed frontend assets, 234/234 live retrieval queries, 174 schemes and 859 reviewed passages verified.
- Actual cloud inference passed (not mocked); response mode `model_selected`, provider `cloudflare_qwen`, model `@cf/qwen/qwen3.8-27b`. PM Vishwakarma test returned 6/6 exact citations in each of English, Tamil and Hindi, all original localized text unchanged.
- Public web UI verified with a synthetic Tamil Nadu student age 21. The results displayed 8 suggested schemes; clicking Get recommendation overview returned AI-organized official evidence for the top three schemes, visibly labelled Qwen 3.8 27B (Cloudflare), including official source links.
- Early actual provider requests correctly fell back due to completion length and invalid ordering; fixing non-thinking settings and the structured schema resolved those defects in the tested routes. Strict independent complete-permutation validation and immediate local evidence fallback remain enabled.
- Cloudflare receives public reviewed evidence and scheme indexes only. Eligibility remains deterministic, and the LLM does not generate unsupported claims or make approval decisions.
- No paid AWS calls, paid upgrade or payment method. The free-tier allowance and per-process attempt ceiling mean Qwen is not unlimited; normal retrieval remains functional if inference is unavailable.

To repeat: open the [live demo](https://janmitra-ai-platform.vercel.app/), enter a synthetic profile and click Get recommendation overview. The explicit API test is `python scripts/verify_cloud_qwen.py` (three calls maximum, only with confirmed free plan).
