# JanMitra college demonstration rehearsal
Use a synthetic applicant, not a real citizen's private details.

## Before the review
- Use the tested release checkout; record the commit and the exact live URL separately.
- Keep a local copy of the release's frontend directory, including assets.
- On a laptop with Python, from the repository root run:
  `python scripts/run_demo.py` (or double-click `START_JANMITRA.cmd` on Windows)
  and open http://127.0.0.1:5500/ in a modern browser.
- Do the following once on the actual laptop and phone. The automated checks
  simulate speech and cannot guarantee a real microphone, voice or printer.

## Main journey (Tamil)
1. Select Tamil. Check welcome audio; start voice input if permitted.
2. Use a fictional 21-year-old female student in Tamil Nadu. Leave name blank if preferred (not required for eligibility). Leave income
   unanswered; inspect and correct the transcript before analyzing.
3. When asked for family income, say "ரெண்டு லட்சம்" or type 200000.
   Confirm the displayed amount before re-running the rules.
   Try "2 to 4 lakh" or "2 lakh 50 thousand": it must not guess the amount.
   State one exact rupee amount, e.g. "2.5 lakh" or 250000, and check the
   review card reflects the correction before submitting.
4. Ask about Vetri Laptop and then "எப்படி விண்ணப்பிப்பது?". Show the
   scheme-specific answer and official application guidance. Explain that
   the result does not guarantee eligibility; institution/department
   verification is still necessary.
5. Open the scheme application guide, Documents, tick one item, and save
   the checklist as a PDF. Open the exported PDF and visually inspect
   complete Tamil letter shapes, links, and document/application details.
   Ensure it contains no applicant name, personal income, or identifiers.

## Resilience check
- Deny microphone access: the manual input route must remain usable.
- Disconnect Wi-Fi while running the local server, reload, then repeat the
  typed route and print. Check Tamil, Hindi and English text. Public official
  links will need internet to open. Device speech recognition may also fail
  offline; the manually entered workflow is the demonstrated fallback.
- Stop audio, revisit the same input box, and verify the repeated guidance.
- While the microphone listens, type a correction. Verify the microphone
  stops and late speech cannot replace the typed age, follow-up or chat
  question. If you change the profile just after submitting it, verify you
  remain on the form and can analyze the revised details again.
- Open the assistant with keyboard Enter and close with Escape. Check that focus returns to the trigger. Type in Tamil/Hindi with the mobile keyboard open; verify the Send and Close controls remain visible, composition does not send prematurely, and long scheme/source text wraps. Ask about PM-KISAN and PMAY together; the assistant must clarify which to check.
- Cancel and edit during analysis; confirm the form remains open after the previous timer would have finished. Submit a profile for a different state. Use Clear and start over directly from results. Verify the earlier profile, chat, guide and checklist no longer appear.
- Return to the live app online, check the actual deployed version and repeat
  the key journey. Do not claim the local candidate has been deployed.

## Guide question: Why not general-purpose ChatGPT/Gemini?
Demonstrate how JanMitra asks only for missing profile information, checks a
source-backed scheme registry consistently, marks unresolved official
conditions, and provides a scheme-specific document and application path.
It is tailored to this welfare workflow, not a claim of superiority over
general-purpose assistants or a government approval. The local Q&A uses
verified catalog data; a live LLM is not required for this rehearsal.

## Final release gate (target: January 3, 2027)

- **Before changing main:** run `python scripts/verify_release.py` with the
  backend test dependencies, Node, Playwright and its Chromium installed.
  Do not publish unless it exits 0. A missing browser or a logic-only pass
  is not a complete automated pass.
- **Actual user device:** complete the journeys above for Tamil and English,
  plus a Hindi text journey. Confirm real mic permission, playback, manual
  fallback, repeated prompts, readable text, and the printed Tamil PDF on
  the intended phone/laptop. Confirm no uncollected facts become eligibility
  approvals and unknown questions do not repeat a different scheme.
- **Release scope:** keep the official, source-backed catalog with separate
  recommendations and official directory; keep the guided document/PDF,
  voice, manual and local Q&A flows. Remove misleading eligibility,
  obsolete application routes, duplicate entries, and unused placeholders
  if they affect the demo. Do not add a live generative service, auto-submit
  forms, or claim a verified cloud/WhatsApp backend simply for the review.
- **Freeze target:** December 31, after core browser checks and only after
  user-approved publication. January 1–2: repeat the main journey on the
  deployed release, check its version and PDF, verify any newly reported
  issue, and keep a local manual fallback. Record outstanding limitations
  rather than guaranteeing zero bugs.

## Free local real-model RAG rehearsal (optional)
- On a 64-bit Windows laptop with Python 3.11 or 3.12, run `PREPARE_JANMITRA_LOCAL_RAG.cmd` before the review while internet is available. The script prepares the isolated Python environment, installs a checksum-pinned official portable llama.cpp CPU runtime and downloads the 1.8 GB model with checksum verification, then verifies actual local inference. On other supported systems follow the manual README setup. Keep free disk space and time for preparation; do not attempt it on the college stage. The local model and its packages must already be on the laptop.
- The setup runs `python scripts/verify_local_rag.py` to prove the model actually orders the retrieved evidence in all three supported locales without AWS. With the environment active, repeat it using the optional `--scheme-ids` flag for the exact one to three schemes you will demonstrate.
- Run `START_JANMITRA_LOCAL_RAG.cmd` (or `python scripts/run_local_rag.py`). Enter a synthetic profile; on main results, paste the temporary local key from the launcher into the source-backed overview, then tap to retrieve and organize evidence. For bounded CPU inference the local main overview uses the first suggested scheme; all other scheme cards remain available. Confirm the displayed mode says AI-organized official evidence, and open the source links as appropriate. Keep the terminal open; Ctrl+C stops both local servers.
- The launcher now preflights one public scheme with the actual local model before opening the browser; wait for the readiness message. Subsequent CPU inference may still take time. Do not confuse local model ordering with the public Render retrieval-only site or unrestricted free-form generation. No AWS keys, subscription or paid calls are required. Physical laptop microphone and actual video playback remain manual checks.

## Scheme-specific eligibility and source verification

Show both routes instead of demonstrating only the chatbot:

1. Profile → recommendations: use fictional applicant details, tap Analyze,
   open the source-backed recommendation overview and review its cited passages.
2. Scheme → Check My Eligibility: open **Kalaignar Kaivinai Thittam** from the
   catalogue. Use a fictional 35-year-old Tamil Nadu resident with five years
   tailoring experience, one family applicant, no disqualifying prior subsidy
   and a ₹3 lakh-or-less project. Select tailoring from the official 25 trades.
   Confirm the result is **official verification required**, not loan approval.
3. Repeat with age 34 or None of these trades; verify an unmatched criterion
   appears. Skip a required answer; the result must remain pending.
4. Open a catalogue-only scheme (e.g. KASP or the historical Tamil Nadu Free Laptop Scheme (not Vetri Laptop)); check that it
   explains why automated eligibility assessment is unavailable.
5. On PMAY-U 2.0, show the source-specific conditional caste and land documents
   and official written steps. On NSP, load the real official OTR video only
   after tapping play; inspect playback on the actual device. If an official
   video is unavailable, the written guide is not represented as a video.
6. Test a live microphone in Tamil, stop mid-prompt, switch voice tones, verify
   speech input and manual fallback on the review laptop and an Android phone.
   Do not supply personal or government identifiers. The exact deployed corpus
   count is shown at `/knowledge-base-status` on the public backend.

For the panel, explain the distinction: **eligibility engine decides screening;
knowledge base supplies cited evidence; optional local LLM organizes retrieved
facts**. Public mode remains retrieval-only to avoid paid model calls. The local
model is a separate demonstrable path after downloading and configuring it.
