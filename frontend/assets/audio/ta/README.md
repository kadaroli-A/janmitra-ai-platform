# Tamil prompt audio

These 17 short pre-rendered instructions are bundled to make the welcome and standard form prompts audible even when the user's browser has no Tamil speech-synthesis voice. The Dec 23 voice-tone update replaces the earlier MMS recordings with a female Tamil neural voice. Nine additional pre-rendered application instructions cover Vetri Laptop, Magalir Urimai, First Graduate (four steps), Thozhi Hostel, Free Milch Cow, and the shared UMIS application instruction for Pudhumai Penn and Tamil Pudhalvan. Individual step playback uses the exact instruction (spoken links and abbreviations are simplified). The Dec 23 evening update bundles the complete application steps and document-list items for ten priority guides (Vetri Laptop, Magalir Urimai, First Graduate, Thozhi Hostel, Free Milch Cow, Pudhumai Penn, Tamil Pudhalvan, National Scholarship Portal, PM-KISAN and UYEGP), plus four intake confirmation and retry phrases. Individual document items and all steps or documents can be read consecutively without a device voice. Other dynamic explanations still use a compatible installed device voice; the app prefers explicitly named female voices and never falls back to an English voice for Tamil text.

Generated from JanMitra's own prompt text using [Piper Tamil Rasa Female (medium)](https://huggingface.co/tinisoft/piper-ta_IN-rasa_female-medium), trained on [AI4Bharat Rasa](https://huggingface.co/datasets/ai4bharat/Rasa); model and dataset are CC BY 4.0 per their published cards. Attribution: tinisoft and AI4Bharat, *Rasa: Building Expressive Speech Synthesis Systems for Indian Languages in Low-resource Settings*, INTERSPEECH 2024 ([paper](https://arxiv.org/abs/2407.14056)). [License](https://creativecommons.org/licenses/by/4.0/). Audio is synthesized and encoded as MP3; no personal data is included. Model weights are not bundled with the application.

Dec24 UI update: two additional bundled eligibility-status summary recordings support phones without a Tamil voice. They distinguish a profile match from a need for official verification, and neither claims government approval. Detailed personalized narration still requires a compatible device voice.

Dec 28 occupation update: thirteen new role-specific Tamil follow-up prompts, plus the earlier four admission prompts, use the same Microsoft Tamil female synthetic voice (ta-IN-PallaviNeural). The inputs are generic JanMitra-authored questions only, never citizen data. These clips allow question playback even without an installed Tamil voice; dynamic narration remains device-dependent.

Dec 28 later update: three additional Tamil neural prompts for registered welfare board membership, spectacles claim and parent education claim; same synthetic voice, no personal data.

Optional Tamil voices A/B: generated locally from JanMitra-authored prompts with Piper 1.5+ and the [Tamil Google medium multi-speaker model](https://huggingface.co/rhasspy/piper-voices/tree/b35e8d70c72a6e090b48d2886a80bce91d8a9593/ta/ta_IN/google/medium). Speakers 1 and 2 are synthetic variants of the volunteer-trained model, not individual identity claims. Dataset: [OpenSLR SLR65](https://www.openslr.org/65/), © 2018–2019 Google Inc., attribution to He et al., LREC 2020. These synthesized MP3 variants are provided under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Original voice remains the default; alternate clips are selected only by user choice and fall back to original then device voice if unavailable. Dynamic prompts without bundled clips still use a compatible device voice. We do not collect any personal information for synthesis. Model weights are not shipped. Reproduce with scripts/generate_tamil_voice_variants.py and the pinned model/checksums.

Scheme-specific eligibility check: six new Tamil recordings cover the scoped
occupation question and five cautious screening summaries (including unavailable
assessment). Generated locally from JanMitra-authored text using the same pinned
Tamil Google medium model and license noted above. The new default and Voice A
clips use speaker 1; Voice B uses speaker 2. Existing default clips are unchanged.
These recordings read a summary without asserting government approval; full
dynamic explanations use a matching device voice when available.

Plain-language scheme-specific update: four additional Tamil recordings explain
the official trade picker, independent current work, family restrictions and
prior government credit choices. Generated with the same pinned Piper model,
speaker 1 (default/A) and speaker 2 (B); no paid TTS or model call.

Expanded eligibility screening: 39 scheme-specific Tamil questions include
school, pension, housing, transport and scholarship criteria. All recordings
generated locally using the same pinned Google Tamil medium Piper model, with
the same CC BY-SA 4.0 attribution above; default/A is speaker 1 and B is
speaker 2. No paid calls and no applicant data. Existing original clips unchanged.

Further screening: 11 additional Tamil questions for pension, disability employment
and education checks, generated with the same pinned local model, license and
speaker variants; each validated for actual non-silent audio.

Third screening batch: 11 Tamil prompts for TABCEDCO enterprise loans and
certified high-support caregiver assistance. Same pinned local Piper model,
CC BY-SA attribution and two speaker variants. All 22 clips decoded and
non-silent; no metered services and no applicant data.

Fourth screening batch: 13 Tamil prompts for agricultural workers and
dependents, bereaved families, handloom nominee/wards, and school scholarships.
Same pinned local Piper model, attribution and two speaker variants.
All 26 clips decoded and non-silent with no metered services or applicant data.

Fifth screening batch: seven Tamil prompts for registered worker maternity,
construction family pension and natural-death/funeral claims. Generated with
the same pinned Piper model and two speakers under the attribution above;
all 14 unique clips decoded and non-silent. No paid calls or applicant data.

Dec 31 document guidance: 49 new Tamil recordings cover the exact confidence
notices, scheme-specific referral contacts and new reviewed document passages.
Generated locally with the pinned Google Tamil medium Piper model noted above,
speaker 1 for default/A and speaker 2 for B, length scale 1.05; no applicant
data or metered calls. The document read-aloud uses the matching device voice
for uncovered text, and explicitly signals unavailable narration on a device
without a Tamil voice. The fallback never substitutes an unrelated document.
