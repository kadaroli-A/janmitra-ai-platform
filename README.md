# JanMitra AI

A browser-based welfare-scheme navigation prototype with English, Tamil, and Hindi interfaces. It offers manual intake and optional browser speech, shows source-grounded pre-screening against a reviewed welfare scheme catalogue, and links to scheme websites. Results show schemes with meaningful matches to the provided profile; the home page has a separate searchable catalog. Where an attributable official photo or graphic can be reused, scheme cards show the publisher’s visual. The link immediately below the visual goes to the official scheme or application guidance website, regardless of the image publisher. Image source attribution is available in a separate Image credits disclosure. Cards without a visual still show the official scheme link.

**Not a government service.** A profile match is not an eligibility decision. The bundled rules do not verify household income, land ownership, or other real-world records. Every result opens its own guide with a summary, individual matched/missing/official verification checks, official application route, and source-backed document guidance. The local review checklist tracks preparation items per scheme within the current profile only; it never uploads or validates documents. Where a checklist is not available, the guide says where to confirm it rather than guessing. Check the current rules, documents, and application route on the relevant official website. Do not enter Aadhaar, bank details, or other sensitive information in the demo. Name is optional and is only used in a greeting, not eligibility. Clear and start over removes earlier profile information, guide reviews and chat from the current page.

## Main workflow and knowledge base

```text
Voice or typed intake → user-confirmed structured profile
    → state/occupation retrieval from the reviewed official evidence index
    → deterministic rule screening (matched / missing / official verification)
    → cited scheme recommendations and scheme-specific application guidance
    → optional authorized model-assisted evidence ordering
```

- `frontend/schemes.js` and `frontend/scheme-expansion.js`: reviewed catalogue, rule fields and conditional scheme-specific screening.
- `frontend/evidence-index.js`: multilingual knowledge base of source URL, section, review date, topic and reviewed summary; the Python backend reads this same index.
- `frontend/scheme-guides.js`: scheme-specific documents, section provenance and application steps.
- `frontend/eligibility.js`: deterministic eligibility checks; unknown facts stay unknown.
- `frontend/scheme-check.js`: temporary per-scheme questions, reuses confirmed profile details without altering the primary occupation or storing new sensitive answers.
- `backend/main_rag.py` / `backend/local_rag.py`: optional guarded model ordering, with public retrieval fallback.

Public deployment uses retrieval only (no paid model invocation). The tested optional local Qwen model orders retrieved evidence while preserving its text and citations. It does not invent or decide eligibility.

## Scheme coverage

- **JanMitra catalogue:** 174 reviewed records (103 Tamil Nadu-specific) with state/UT and central schemes. This checkout supports personalized rule-based screening for 163 records; the remaining 11 are discovery-only until official criteria can be verified. Home groups entries by state/UT or category, with combined filters and a scheme-name search. Supported entries include localized application and document guidance. Results are separate and never infer eligibility from a portal listing or from a visitor’s preferred state alone when key data is unavailable.
- **December 24 catalog expansion:** Added six browse-only Tamil Nadu records: ADW funeral and occupational tools, three worker-board claims (family pension, natural death/funeral, accident), and Per Drop More Crop micro-irrigation. Source links and current-window caveats are in each record; do not infer eligibility. A second increment adds three TABCEDCO repayable loan programs (official eligibility page and FAQ conflict on offline submission and group limits; use online route and confirm), BC and ADW welfare hostels and the PM-YASASVI pre-matric girls component. Added ST pre-matric and girls incentive plus the ADW/ST overseas higher education scholarship from the administering department. Current intake must be confirmed. The six records originally added covered four marriage assistance routes, PICME MRMBS and agricultural mechanisation. Marriage assistance routes now include individualized pre-screening where current district rules support it; Widow remarriage and maintenance allowance use conservative screening with disputed boundary cases requiring official verification; PICME maternity uses conservative route and official verification. Agricultural mechanisation and many formerly browse-only records now have reviewed individual-route screening. Every record has application and document guidance in three languages.
- **December 23 catalog expansion:** Two housing schemes from the [Adi Dravidar Welfare Department](https://tnadw.tn.gov.in/schemes), three fisheries savings/lean-period routes from the [Fisheries Department](https://www.fisheries.tn.gov.in/includes/assets/pdf/Start-A-Business/Welfare_Schemes.pdf) and [e-Sevai service list](https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx), and four [registered worker-board claims](https://tnuwwb.tn.gov.in/claims/login). These remain discoverable in the catalogue. Reviewed routes now screen on explicit beneficiary and claim facts, never on state, age or gender alone. Confirm current windows and amounts where not established.
- **Enterprise and accessibility expansion:** NEEDS, AABCS, Kalaignar Kaivinai, TAHDCO Vetri Thozhil Munaivor and Mannin Magal, disability travel concession and free competitive exam coaching. Cross-check current MSME rules with the [District Industries Centre](https://erode.nic.in/district-industries-centre/); older portal PDFs sometimes conflict with current district guidance. TAHDCO is linked from the official state district scheme directory. Training is not cash assistance or job placement.
- **Official directory:** Home links to [myScheme’s states and UTs](https://www.myscheme.gov.in/search/state/all-states) and [category search](https://www.myscheme.gov.in/search). These open official pages in a new tab. JanMitra sends no profile to myScheme and does not import its listings into recommendations.
- **Verification:** A published listing or operational scheme does not mean new applications are open. A dated official document, a currently running programme, and an open application window are separate facts. Do not use unknown as eligible. If evidence for an application window or a specific checklist is missing, say where to verify instead.
- **Expansion:** Review new rules and guides in English, Tamil and Hindi before inclusion. Prefer the administering department’s latest rules over older summaries. No automated extraction from myScheme; a bulk integration requires official access, such as publisher-authorized [myScheme on API Setu](https://directory.apisetu.gov.in/api-collection/myscheme), and separate validation before making recommendations.

### Nationwide expansion (20 December 2026)

[The reviewed expansion records](frontend/scheme-expansion.js) retain each programme’s official service link, government evidence, review date, language-specific application steps and document guidance. These 22 entries span 15 new states/UTs and three central programmes. A scheme can be in operation even when fresh registration is between cycles. Where core relevance fields are not collected (such as disability, widowhood, pregnancy or a child’s care category), the scheme is searchable in the catalog but stays out of profile results.

### Tamil Nadu expansion (22 December 2026)

Forty-five new source-backed Tamil Nadu records cover BC/MBC/DNC scholarships, government-school reservation and AICTE tuition waivers, ADW scholarships/internships, skill training, CMCHIS, Tholkudi, TWEES, Girl Child Protection and sewing machine assistance, plus pension variants, unemployment assistance, student transport and polytechnic fee support, school bicycle/rural girls incentives, maternal-care programmes and Vetri home garden kits, disability support and education allowances, emergency road-accident coverage, home healthcare, diabetic foot care, fisheries relief and Uzhavar education/incapacity. Restricted applicants remain browse-only until the necessary criteria are available; there is no automatic eligibility verdict. The First Graduate guide now distinguishes e-Sevai certificate collection and TNEA counselling. Annual family income is optional and enables numeric rule checks only for schemes with verified limits; missing income is not assumed eligible. District and rural/urban are optional context, not eligibility claims. Optional student details (course, institution, year, first-graduate status, government-school history) and farmer land status refine known scheme rules; uncollected community requirements stay browse-only.

### Official source checks: 20 December 2026

| State | Scheme | Official evidence |
| --- | --- | --- |
| Tamil Nadu | UYEGP | [Current-year dashboard](https://msmeonline.tn.gov.in/uyegp/), [current portal eligibility page](https://msmeonline.tn.gov.in/uyegp/check_your_eligibility.php), [enclosures](https://msmeonline.tn.gov.in/uyegp/pdf/enclos.pdf). Follow the eligibility page rather than copying historical FAQ thresholds. |
| Telangana | Mahalaxmi free bus travel | [Mulugu district: benefits and ticket process](https://mulugu.telangana.gov.in/schemes/) and [district programme scope](https://bhoopalapally.telangana.gov.in/scheme/mahalaxmi-women-empowerment/). The guide is for buses, not LPG. |
| Karnataka | Shakti bus travel | [KSRTC guidelines hosted by NITI for States](https://www.nitiforstates.gov.in/public-assets/Policy/policy_files/SSSNAR000324.pdf), [2026–27 programme context](https://varthe.karnataka.gov.in/newsdetails/69cb6e1b64391620c8052e7a). Confirm current accepted proof with the operator. |
| Odisha | SUBHADRA | [Department guidelines and SOP](https://wcd.odisha.gov.in/en/notification/circular-%26-guidelines), [official fifth instalment release](https://cm.odisha.gov.in/en/latest-news/launch-fifth-instalment-subhadra-raksha-purnima-womens-empowerment-ultimate-goal). New intake not independently established. |
| Odisha | CM-KISAN | [Registration and AgriStack requirement](https://cmkisan.odisha.gov.in/), [programme rules](https://cmkisan.odisha.gov.in/pdf/CM-KISAN-Guideline.pdf). |
| Odisha | Krishi Vidya Nidhi | [Scheme guideline](https://agri.odisha.gov.in/en/schemes-agriculture/agriculture/cm-kisan), [official application workflow](https://scholarship.odisha.gov.in/website/how-to-apply). Cycle-specific intake and document checklist need confirmation. |
| West Bengal | Kanyashree K1/K2 | [Programme portal](https://kanyashree.wb.gov.in/), [district application and document guidance](https://purbamedinipur.gov.in/kanyashree/). |
| Kerala | KASP | [State Health Agency](https://sha.kerala.gov.in/?lang=en), [beneficiary verification schedule](https://sha.kerala.gov.in/wp-content/uploads/2023/03/vol3_schedule.pdf#page=10). Browse-only without verified family records. |

### Scheme images

The [image registry](frontend/scheme-images.js) records the exact official source, publisher and, where embedded, the reuse policy. Any locally hosted graphic is presented as a dated source illustration, not current eligibility or evidence of government endorsement. PIB-sourced assets use its [copyright policy](https://www.pib.gov.in/content/3604_2_CopyrightPolicy.aspx?lang=1&reg=6); never assume that everything on a government domain or material credited to third parties can be reused. Scheme-specific official website links are separate from image provenance. The Vetri Laptop card links to the official ELCOT scheme portal; this does not mean individual applications are open. No government asset is loaded in the background from a third-party origin. If an image is not available, the application guide remains usable without a graphic.

## Run the demo

The local front end packages original OFL-licensed Inter, Noto Sans Tamil and Noto Sans Devanagari fonts, so the catalog and printable checklist do not require Google Fonts. The local manual flow works without internet once the frontend files are available; microphone recognition and official government links may require connectivity.


From the repository root, run:
```bash
python scripts/run_demo.py
```
On Windows, double-click `START_JANMITRA.cmd`. The launcher serves only the frontend on 127.0.0.1, opens the local URL if possible and requires no external Python packages. Use `--no-browser` to open the link yourself or `--port 5501` if port 5500 is already in use. Keep the terminal open until the demo is finished. The equivalent manual command is `python -m http.server 5500 --bind 127.0.0.1 --directory frontend`.

Open [http://127.0.0.1:5500](http://127.0.0.1:5500/), choose a language, then choose **Enter Details Manually**. Name is optional. The analysis page offers **Cancel and edit details**; intake and results pages offer **Clear and start over**. These controls cancel stale analysis and print work. Try a synthetic profile, such as an 18-year-old student in Tamil Nadu. When a field required by a bundled rule is missing, that rule reports **More information needed**, not a match. The assistant answers named catalog queries such as “What is PM-KISAN?” without a backend.

Microphone input and read-aloud depend on browser support, microphone permission, and installed voices. If capture is unavailable or no speech is received, the app opens manual entry and explains why. Review and edit transcribed details before analyzing. Missing basic details trigger localized voice questions, followed by a microphone attempt when the audio prompt completes; a visible answer-by-voice button and manual entry remain available. Every later field tap repeats its guidance;  a voice question in the chatbot stays in the input until you press Send. Seventeen common Tamil welcome and form prompts are bundled as female neural audio, independent of installed device voices. Thirty-four additional Tamil recordings cover ten priority scheme guides and intake confirmation/retry messages, plus two eligibility-status summaries. Each application step and document item has its own listening control, and the full list can play in order. These ten guides have bundled audio for all steps and document items. Other narration uses a matching device voice and prefers a compatible female voice when available; its exact sound depends on the device. Tamil and Hindi speech never deliberately use an installed English voice as a substitute. The equivalent text is always available. Read-aloud can be stopped and chatbot replies have a replay button. If playback cannot start or finish, it times out with a visible notice. The results page links to [official myScheme search](https://www.myscheme.gov.in/search) for schemes outside the demo catalog; no applicant data is sent through that link. Search the catalog for வெற்றி மடிக்கணினி (Vetri Laptop), மகளிர் உதவித்தொகை (Magalir Urimai Thogai), and other Tamil Nadu student and women’s programs. The catalog lists official checks rather than inferring qualification from student status or gender alone. This demo does not submit applications or authenticate messages about schemes.

## Optional explanation API

The FastAPI backend is separate from the browser’s rule checks. The API starts without AWS access and serves a clear demo response when cloud explanations are off.

```bash
python -m venv .venv
# Activate the environment, then:
python -m pip install -r backend/requirements.txt
python -m uvicorn backend.app:app --host 127.0.0.1 --port 8000
```

- `GET /health` checks whether the API is running.
- `POST /ask-ai` takes `{"language":"en","input":{"question":"Your question"}}` and returns text plus an optional audio filename. It does not calculate eligibility.
- To opt in to Bedrock locally, use your own configured AWS credentials and access to the model, then set `JANMITRA_BEDROCK_ENABLED=1`. `AWS_REGION` and `JANMITRA_MODEL_ID` override the defaults. This integration expects the Meta Llama prompt/response format. Cloud calls may cost money; the static demo keeps profile and Q&A logic local.
- Optional English Polly audio: `JANMITRA_POLLY_ENABLED=1`. Tamil and Hindi may use browser speech when supported. Text is retained when audio fails.
- The optional API remains available for separately authorized integration or local testing. The browser assistant uses the bundled catalog and rules rather than an ungrounded cloud response. Do not expose the optional service publicly without authentication, rate limits, and an audio-retention policy. Never commit credentials.

### Source-grounded evidence retrieval

The local chatbot retrieves reviewed primary-source passage summaries by exact scheme and question topic from `frontend/evidence-index.js`, which is shared with the backend. Each passage has a government source URL, section, check date and English/Tamil/Hindi summaries. This checkout contains 817 source-attributed passages covering all 174 catalogue records. These are multilingual paraphrases of reviewed official scheme sections, not a database of copied PDFs. All 174 have scheme-specific application and document guidance; 113 have a published official checklist and 61 have partial preparation guidance pending a complete current list. Fee and deadline facts are shown only where their particular source supports them; unknown facts remain unknown. Retrieval never changes the eligibility decision or checks government records. Explicitly reviewed preferred sources are ranked first for their specific topic in the chatbot and the backend; the browser and API use identical topic-diverse selection for the main overview. A review date alone is not treated as a publication date or reliability score.

**Main recommendation flow:** the reviewed catalogue now acts as a local retrieval index. A coarse state and occupation query prioritizes relevant records, then the unchanged deterministic eligibility engine checks every screenable scheme (including lower-priority candidates). No candidate is discarded by retrieval; browse-only records remain discoverable in the catalogue but not treated as personalized eligibility. Ordinary public overview requests immediately display reviewed, bundled evidence with an explicit local retrieval (no model generation) label. The API may replace it only after exact citation validation; if unreachable or invalid, the local evidence remains. The authorized local model demo retains its explicit loading path. Each personalized card and guide displays the applicable official evidence passage and section/date when indexed, or an explicitly labelled curated catalogue source when it is not. Profile queries and eligibility results stay in the browser. From the main recommendation card or guide, a citizen can explicitly request a source-backed explanation; only its public scheme ID and language are sent to the JanMitra API. Rules remain authoritative.

The optional local API `POST /evidence-answer` accepts only public scheme ID, topic and language. It rejects arbitrary user text and profile fields. Example:

```json
{"scheme_id":"e-shram-registration","topic":"fee","language":"en"}
```

It returns source-backed text and links without an external provider. Set `JANMITRA_EVIDENCE_GENERATION_ENABLED=1` only when deliberately testing an authorized Bedrock account; optional model-assisted extractive ordering receives the retrieved public facts only. Unknown evidence abstains, and missing/invalid model output falls back to the retrieved text. The model cannot add or remove evidence facts, and the public browser demo uses local deterministic retrieval. The reviewed passage index covers every catalogue scheme and the main results use source-grounded retrieval. It is a curated JavaScript/JSON knowledge base, not a vector database or a copy of full government PDF files. Paid public generation is not enabled; optional local model-assisted ordering is described below. The older optional `/ask-ai` route is not part of this grounded flow.

### Main recommendation RAG API

`POST /recommendation-evidence` takes only `{"scheme_id":"pm-kisan","language":"en"}`. It retrieves up to six topic-diverse, scheme-scoped chunks; unavailable evidence abstains. The main recommendation card and expanded guide provide an explicit request button. By default responses are extractive, labelled retrieval. To deliberately enable actual Bedrock text synthesis for an authorized demo, set `JANMITRA_RECOMMENDATION_GENERATION_ENABLED=1` and a strong server-side `JANMITRA_RECOMMENDATION_GENERATION_TOKEN`. The expanded guide accepts that optional access key for one request only and clears it; no credentials or profile data are stored or forwarded to the model. Do not enable paid generation on an unauthenticated public route. The model returns short claims with passage IDs; validation rejects unknown citations, unexpected numeric figures and obvious approval claims, and falls back to reviewed evidence. These are structural safeguards, not proof of semantic correctness. The original evidence is available; generated prose cannot influence eligibility. Public deployment does not invoke a live model; actual local Qwen model-assisted ordering was verified on a Windows CPU laptop.

The checked-in demo does not include live WhatsApp or vector retrieval. Actual LLM generation requires separately authorized configuration and cost approval.

## Offline tests

```bash
node --test tests/*.test.cjs
python -m pip install httpx
python -m unittest discover -s tests -v
```

The API tests mock the cloud providers; they do not spend AWS credits. Local HTTP tests request every declared script, stylesheet, graphic, audio prompt and font and compare the served bytes with the local asset. These checks do not play audio or render layouts. An optional DOM-level test (`node tests/dom_session_smoke.cjs` with jsdom available) exercises the actual page scripts and synthetic form inputs, including cancel/edit, optional name, print cancellation and fresh-profile reset. It does not replace the browser release gate.

For a complete automated release check, install Playwright and Chromium and run the verification script. It starts a local HTTP server, runs all browser suites using synthetic data, and exits nonzero if any test fails or browser verification is missing:

```bash
python -m pip install playwright
python -m playwright install chromium
python scripts/verify_release.py
```

The individual browser smoke tests block external traffic and use synthetic profiles. Set `JANMITRA_TEST_CHROMIUM` or pass `--chromium` to use an existing headless Chromium binary. `--logic-only` exits with code 2 after passing logic tests because browser verification remains incomplete. A full automated pass is not a substitute for the physical-device and PDF visual checks in [DEMO_REHEARSAL.md](DEMO_REHEARSAL.md).

The voice smoke suite injects synthetic speech events and mock voice lists. AWS contract tests stub the SDK; neither test proves that a physical microphone, a specific device voice, or a live AWS account is working.

### Optional live provider checks

Run these only with your own configured AWS session and approval for metered calls. Each command makes one real request; neither runs as part of the automated suite.

```bash
python -m backend.test_bedrock --allow-metered
python -m backend.test_polly --allow-metered
```

To test a physical microphone, open the demo in a compatible browser, allow the site to use the microphone, choose a language, and speak a synthetic profile. Confirm the transcribed fields before continuing. Do not use actual personal details.

### Citizen-friendly interface

The cream-and-green interface offers readable multilingual controls, status-labelled cards and a separate conditional-information list (not recommendations). The assistant uses native buttons with translated accessible names, keyboard open/close and focus restoration, and does not send on Enter while Tamil/Hindi input is still composing. Its composer adjusts to the visible viewport. Real phone keyboard and screen-reader behavior still require physical validation. Personalized application preparation is divided into Eligibility, Documents and How to Apply; voice controls and checklist progress are retained across stages. Navigation cancels audio without altering reviewed document items. No government approval or submission is implied.


### Guided follow-ups and scheme questions

After results, JanMitra asks one relevant missing fact at a time. Voice answers are shown for confirmation before recalculating; users can type, choose an answer or skip. Unknown facts remain unknown. The catalog-grounded assistant remembers the last named scheme for supported follow-up questions about eligibility, documents and application steps; unsupported questions clear the active scheme and prompt users to name a catalog scheme. If a question names multiple distinct schemes, the assistant asks which one to check rather than selecting one arbitrarily. Answers include official links, use the current self-reported profile where relevant, and do not submit forms or send the profile to the backend. This is a deterministic catalog assistant, not a live generative model. In a scheme guide, choose **Print / Save checklist as PDF** and use the browser print dialog to save a printable, multilingual copy with document review marks, steps and official links, excluding personal identifiers.

### Illustrated application walkthroughs

The How to Apply panel and catalog link to individually sourced real government-published or government-portal-linked videos/tutorial sources for 18 schemes. PM Vishwakarma includes separate official Tamil, English and Hindi registration walkthroughs, with the selected language first. NSP OTR is the original government-hosted MP4, while verified YouTube uploads load only after an explicit tap via the privacy-enhanced player. Original links remain available in case embedding fails. Titles and scope are localized (actual video language may differ); videos covering a supporting step are not represented as complete application walkthroughs. The TNeGA and UMANG entries link directly to official tutorial listings rather than claiming verified playback. No fabricated illustrated video is shown for schemes without a verified tutorial; written steps and official scheme websites remain available. No personal profile information is sent. Sources and media IDs are maintained in `OFFICIAL_APPLICATION_VIDEOS` in `frontend/app.js`.

### Official thumbnail coverage update (27 December 2026)
13 additional exact-scheme government-source visuals are available: Tamil Pudhalvan, AABCS, free bicycle, Makkalai Thedi Maruthuvam, KKT, TWEES, NATS, SUBHADRA, PM-VBRY, micro-irrigation, PMMVY, Vetri Magalir goat (official illustration), and PM-Kisan Maandhan (official infographic). At that update the registry had 34 locally stored visuals across 140 schemes; the catalogue has since expanded. Actual public event/field photos and official illustrations are explicitly identified in the visible image caption. Government application links remain separate from image credits. No substitute stock image or fabricated official artwork is used where the source image is missing. District-source reuse permission is not independently verified; source and original image URL are recorded for each, and PIB/PMO copyright-policy URLs are retained where verified.

### Optional free local RAG demo

The cloud service continues to default to Bedrock and retrieval-only unless deliberately enabled. To run a free offline model locally, install `backend/requirements-local-llm.txt` separately, obtain an approved compatible GGUF model, and set `JANMITRA_RECOMMENDATION_PROVIDER=local`, `JANMITRA_LOCAL_MODEL_PATH`, `JANMITRA_RECOMMENDATION_GENERATION_ENABLED=1`, and a strong `JANMITRA_RECOMMENDATION_GENERATION_TOKEN` in the backend environment. Start Uvicorn on 127.0.0.1:8000 and open the locally served frontend on port 5500 with `?localRag=1`. Enter the demo key only in the expanded guide's one-request field. The key is not embedded or persisted. Never use this flag on the public site. Local mode generates a complete ordering of the retrieved official passage IDs and displays the reviewed passages unchanged. Real local free-form Tamil and Hindi trials omitted or distorted important qualifications, so that unsafe output is not shown. Invalid, duplicate or incomplete orders fall back to deterministic retrieval. Local model access is not a claim that Bedrock or Render generative synthesis works.

### Main recommendations: grounded batch explanation

The main results page (not the chatbot) now offers a source-backed overview for up to three of the user's rule-screened, evidence-indexed schemes. Only the displayed public scheme IDs and language are sent on an explicit tap. The backend retrieves reviewed multilingual passages and either returns them unchanged or asks a configured Bedrock Converse model to generate their ordering. It verifies every passage ID exactly once within its own scheme before rendering the original text. No applicant profile, unsupported free-form claims, or AI changes to eligibility are allowed. Failed or incomplete model output falls back to retrieval. The main UI independently checks cited facts against the bundled evidence index.

To enable the optional metered demo, configure `JANMITRA_MAIN_RAG_ENABLED=1`, a supported account-authorized `JANMITRA_MAIN_RAG_MODEL_ID` (Bedrock Converse), and a strong `JANMITRA_MAIN_RAG_TOKEN` in the backend environment. The default is retrieval-only; a one-request token is entered on the results page and cleared immediately. `JANMITRA_MAIN_RAG_MAX_CALLS` defaults to 3 attempted generations per process (max 20; restarts reset it, not a billing guarantee). Use a restricted AWS role/account and budget controls; do not place secrets in web source or GitHub. The public endpoint cannot spend without both opt-in configuration and an authorized token. The implementation deliberately uses controlled extractive output because small-model free-form trials distorted eligibility exceptions. Live model invocation and free-form generative quality must be verified separately.

AWS Converse integration follows https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html . Model availability and cost vary by region/account.

### Free local main-recommendation AI (optional, no paid cloud call)

The main results overview supports `JANMITRA_MAIN_RAG_PROVIDER=local` in addition to the disabled-by-default cloud option. A local Qwen3 1.7B model generates a structured per-scheme ordering of all retrieved official passages. The laptop results overview bounds local model inference to the first matching scheme; every other reviewed scheme card remains available. Public retrieval continues to support up to three schemes. The API rejects duplicates, omissions or invented indexes; English source material is used for the ordering while the citizen sees the selected language's unchanged, cited reviewed facts. This avoids the unsafe free-form multilingual model outputs observed during testing. It is a real local model-assisted RAG path, not unrestricted free-form text synthesis; the model cannot decide personal eligibility.

1. On a Windows x86-64 demo laptop with 64-bit Python 3.11 or 3.12, double-click `PREPARE_JANMITRA_LOCAL_RAG.cmd` once while internet is available. It uses a dedicated `.venv`, a checksum-pinned official portable llama.cpp CPU binary (no CPU-specific Python wheel), downloads the pinned model, and runs the real-model verifier. After it succeeds, skip directly to step 3. For manual setup on other supported systems, create a Python 3.12 virtual environment, install `python -m pip install -r backend/requirements.txt`, and install the optional local requirements with the official CPU wheel index: `python -m pip install --only-binary=:all: --extra-index-url https://abetlen.github.io/llama-cpp-python/whl/cpu -r backend/requirements-local-llm.txt`. If a matching wheel is unavailable, stop and use the static demo or prepare a compatible laptop; do not enable paid inference.
2. `python scripts/setup_local_model.py --download` (about 1.8 GB, one-time internet download, verifies the pinned Apache-2.0 Qwen model at [official Qwen repository](https://huggingface.co/Qwen/Qwen3-1.7B-GGUF)). The weights are stored outside the repo.
3. Run `python scripts/run_local_rag.py` (Windows: `START_JANMITRA_LOCAL_RAG.cmd`). The Windows launcher prefers the prepared virtual environment. It binds only 127.0.0.1, disables AWS/Polly flags, opens the local demo and prints a temporary local access key. Paste the key into the **Source-backed recommendation overview** on the results page and click. The launcher preflights one public scheme with the actual local model before opening the browser; wait for the readiness message. The rest of the scheme guidance remains usable while CPU inference runs.
4. For an offline rehearsal after setup, disable networking if desired; the local model and curated KB are local. Official websites and videos require internet. The free public Render deployment stays retrieval-only: its free 512 MB RAM / 0.1 CPU plan is insufficient for the pinned 1.8 GB model and inference runtime. The live website does not download model weights or invoke paid APIs. This loopback setup runs on the laptop, not a separate phone; use the public retrieval-only phone demo separately. No model key or credentials should be put in GitHub.

To reproduce the real three-language local evaluation (not the ordinary mocked unit tests), run `python scripts/verify_local_rag.py` after downloading the model. This runs three local CPU inference requests (default: the six-passage PM Vishwakarma scheme) and rejects any dropped/altered evidence; AWS clients are explicitly blocked. The verifier now compares exact reviewed source sets rather than assuming four passages per scheme; you can supply one to three actual demo scheme IDs with `--scheme-ids`. On 29 December 2026 the pinned model returned three valid `model_selected` responses for PMUY, MUDRA and PM Kisan Maandhan, each with all 12 localized source passages. Measured API durations on the test cloud CPU were 45.33s (first English request), 7.29s Tamil and 6.36s Hindi then. On 30 December 2026 the single six-passage PM Vishwakarma request passed all three locale checks with the stricter unique-permutation grammar (EN cold 126.13s, TA warm 5.53s, HI warm 5.29s). The larger 14-passage batch fell back safely and is not the laptop demo default. Model reuse and machine performance affect timing; prepare the local model before taking the stage. These are not public Render LLM tests.

### Offline coverage audit

Run `node scripts/audit_coverage.cjs` to list the current screening count, source-backed knowledge base, document checklist status, official tutorial coverage and remaining discovery-only records. Add `--json` for a per-scheme machine-readable report. These are computed from the exact checkout, not hard-coded progress estimates; no citizen profile, network or paid model call is used.

### Public release verification (no paid model calls)

After deploying the same commit to the frontend and backend, run `python scripts/verify_live_release.py` from that checkout. It compares eleven deployed assets and live corpus status, checks reviewed preferred document/status sources in all three languages, and sends only public scheme IDs and language to the main overview. It intentionally sends no AI access token or personal profile, and fails if a public response is not retrieval mode or its claims do not match reviewed passages. It does not replace the browser suite or physical microphone/audio/video checks.

**Full-profile voice intake:** Older mobile browsers can deliver speech in multiple final fragments. Intake accumulates the reviewed fragments until recognition finishes or the user stops it, shows an ephemeral heard-text preview locally, recognizes guarded spoken ages in Tamil, English and Hindi (including common Tanglish), and maps gendered student-role words to Student only. Gender remains unanswered unless explicitly stated. Missing facts still prompt manual or voice confirmation; actual physical-device recognition depends on the chosen language and browser.
