import os
import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient
from backend import app as api

class RecommendationRagTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(api.app)
        self.q = {"scheme_id": "tn-twees", "language": "en"}

    def test_public_retrieval_topics_and_no_profile(self):
        with patch.dict(os.environ, {"JANMITRA_RECOMMENDATION_GENERATION_ENABLED": "0"}), patch.object(api, "aws_client") as aws:
            result = self.client.post("/recommendation-evidence", json=self.q).json()
            self.assertEqual(result["mode"], "retrieval")
            self.assertTrue(4 <= len(result["sources"]) <= 6)
            self.assertTrue(all(r["id"].startswith("twees-") for r in result["sources"]))
            self.assertTrue(any("optional" in r["text"] for r in result["sources"]))
            self.assertEqual(self.client.post("/recommendation-evidence", json={**self.q,"profile":{"name":"private"}}).status_code,422)
            self.assertEqual(self.client.post("/recommendation-evidence",json={**self.q,"scheme_id":"unindexed"}).json()["mode"],"abstain")
            aws.assert_not_called()

    def test_generation_auth_and_validation(self):
        good=[{"text":"Project limit is ₹10 lakh.","citations":["twees-finance"]}]
        env={"JANMITRA_RECOMMENDATION_GENERATION_ENABLED":"1","JANMITRA_RECOMMENDATION_GENERATION_TOKEN":"local-test-only"}
        with patch.dict(os.environ,env),patch.object(api,"synthesize_recommendation_bedrock",return_value=good) as model:
            self.assertEqual(self.client.post("/recommendation-evidence",json=self.q).json()["mode"],"retrieval")
            model.assert_not_called()
            self.assertEqual(self.client.post("/recommendation-evidence",json=self.q,headers={"Authorization":"Bearer wrong"}).json()["mode"],"retrieval")
            model.assert_not_called()
            res=self.client.post("/recommendation-evidence",json=self.q,headers={"Authorization":"Bearer local-test-only"}).json()
            self.assertEqual(res["mode"],"generated")
            self.assertEqual(res["claims"],good)
            self.assertEqual(model.call_args.args[1],"en")
        bads=[[{"text":"Project limit is ₹99 lakh.","citations":["twees-finance"]}],
              [{"text":"You are eligible.","citations":["twees-finance"]}],
              [{"text":"Unsupported","citations":["unindexed"]}],
              [{"text":"No sources","citations":[]}]]
        for bad in bads:
            with patch.dict(os.environ,env),patch.object(api,"synthesize_recommendation_bedrock",return_value=bad):
                result=self.client.post("/recommendation-evidence",json=self.q,headers={"Authorization":"Bearer local-test-only"}).json()
                self.assertEqual(result["mode"],"retrieval")
        with patch.dict(os.environ,env),patch.object(api,"synthesize_recommendation_bedrock",side_effect=RuntimeError):
            self.assertEqual(self.client.post("/recommendation-evidence",json=self.q,headers={"Authorization":"Bearer local-test-only"}).json()["mode"],"retrieval")

    def test_canonical_frontend_cors(self):
        r=self.client.options("/recommendation-evidence",headers={"Origin":"https://janmitra-ai-platform.vercel.app","Access-Control-Request-Method":"POST","Access-Control-Request-Headers":"content-type,authorization"})
        self.assertEqual(r.status_code,200)
        self.assertEqual(r.headers["access-control-allow-origin"],"https://janmitra-ai-platform.vercel.app")

    def test_live_corpus_status(self):
        result=self.client.get("/knowledge-base-status").json()
        self.assertEqual(result,{"passages": 859, "schemes": 174, "latest_review": "2026-12-31"})

    def test_local_provider_remains_opt_in_and_auth_guarded(self):
        env={"JANMITRA_RECOMMENDATION_GENERATION_ENABLED":"1","JANMITRA_RECOMMENDATION_GENERATION_TOKEN":"local-test-only",
             "JANMITRA_RECOMMENDATION_PROVIDER":"local"}
        source_rows=self.client.post("/recommendation-evidence",json=self.q).json()["sources"]
        good=[r["id"] for r in reversed(source_rows)]
        with patch.dict(os.environ,env),patch("backend.local_rag.synthesize_local",return_value=good) as local,patch.object(api,"aws_client") as aws:
            self.assertEqual(self.client.post("/recommendation-evidence",json=self.q).json()["mode"],"retrieval")
            local.assert_not_called()
            result=self.client.post("/recommendation-evidence",json=self.q,headers={"Authorization":"Bearer local-test-only"}).json()
            self.assertEqual(result["mode"],"model_selected")
            self.assertEqual(result["claims"],[{"text":r["text"],"citations":[r["id"]]} for r in reversed(source_rows)])
            aws.assert_not_called()
            for bad in [good[:-1], [good[0]]*len(good), ["unknown"]+good[1:]]:
                local.return_value=bad
                fallback=self.client.post("/recommendation-evidence",json=self.q,headers={"Authorization":"Bearer local-test-only"}).json()
                self.assertEqual(fallback["mode"],"retrieval")

    def test_canonical_benefit_and_deadline_evidence(self):
        from backend.evidence import EvidenceQuery, retrieve, index
        allowed = {"age","eligibility","income","fee","status","benefit","documents","apply"}
        self.assertTrue(all(set(row["topics"]) <= allowed for row in index()))
        for lang in ("en","ta","hi"):
            for ident in ("tn-needs","tn-aabcs","tn-kalaignar-kaivinai","tn-tabcedco-individual","tn-mannin-magal"):
                rows=retrieve(EvidenceQuery(scheme_id=ident,topic="benefit",language=lang))
                self.assertTrue(rows, (ident,lang))
                self.assertTrue(all(row["text"] and row["source_url"] for row in rows))
            rows=retrieve(EvidenceQuery(scheme_id="pm-matru-vandana",topic="status",language=lang))
            self.assertTrue(any(row["id"]=="pmmvy-deadline" for row in rows))

    def test_adw_scholarships_distinct_grounded_retrieval(self):
        ids = ("tn-adw-higher-special", "tn-adw-law-internship", "tn-adw-skill-voucher", "tn-adw-phd")
        with patch.dict(os.environ, {"JANMITRA_RECOMMENDATION_GENERATION_ENABLED": "0"}), patch.object(api, "aws_client") as aws:
            for lang in ("en","ta","hi"):
                for ident in ids:
                    r = self.client.post("/recommendation-evidence",json={"scheme_id":ident,"language":lang})
                    self.assertEqual(r.status_code,200)
                    data=r.json()
                    self.assertEqual(data["mode"],"retrieval")
                    self.assertTrue(data["sources"])
                    self.assertTrue(any(row["id"].endswith("-docs") for row in data["sources"]))
                    self.assertTrue(any("tnadw.tn.gov.in/scholarships/" in row["source_url"] for row in data["sources"]))
            aws.assert_not_called()

    def test_disability_distinct_retrieval_no_model(self):
        ids=("tn-disability-maintenance","tn-high-support-caregiver","tn-air-bed-support","tn-disability-student-scholarship","tn-visual-reader-allowance")
        with patch.dict(os.environ, {"JANMITRA_RECOMMENDATION_GENERATION_ENABLED":"0"}), patch.object(api,"aws_client") as aws:
            for lang in ("en","ta","hi"):
                for ident in ids:
                    r=self.client.post("/recommendation-evidence",json={"scheme_id":ident,"language":lang})
                    self.assertEqual(r.status_code,200)
                    d=r.json()
                    self.assertEqual(d["mode"],"retrieval")
                    self.assertTrue(any(row["id"].endswith("-docs") for row in d["sources"]))
                    self.assertTrue(all(row["source_url"] for row in d["sources"]))
            aws.assert_not_called()

    def test_worker_and_farmer_evidence_no_model(self):
        ids=("tn-uzhavar-incapacity","tn-uzhavar-dependent-education","tn-adw-funeral","tn-adw-occupational-tools","tn-uwwb-accident")
        with patch.dict(os.environ, {"JANMITRA_RECOMMENDATION_GENERATION_ENABLED":"0"}), patch.object(api,"aws_client") as aws:
            for lang in ("en","ta","hi"):
                for ident in ids:
                    r=self.client.post("/recommendation-evidence",json={"scheme_id":ident,"language":lang})
                    self.assertEqual(r.status_code,200)
                    d=r.json()
                    self.assertEqual(d["mode"],"retrieval")
                    self.assertTrue(any("docs" in row["id"] for row in d["sources"]))
                    self.assertTrue(all(row["source_url"] for row in d["sources"]))
            aws.assert_not_called()


    def test_health_evidence_no_model_and_specific_citations(self):
        ids=("tn-janani-suraksha","tn-jssk","tn-makkalai-thedi-maruthuvam","tn-padham-paadhukappom","tn-muthulakshmi-maternity")
        with patch.dict(os.environ, {"JANMITRA_RECOMMENDATION_GENERATION_ENABLED":"0"}), patch.object(api,"aws_client") as aws:
            for lang in ("en","ta","hi"):
                for ident in ids:
                    r=self.client.post("/recommendation-evidence",json={"scheme_id":ident,"language":lang})
                    self.assertEqual(r.status_code,200)
                    d=r.json()
                    self.assertEqual(d["mode"],"retrieval")
                    self.assertGreaterEqual(len(d["sources"]),4)
                    self.assertTrue(all(row["source_url"] for row in d["sources"]))
                    self.assertTrue(all(set(c["citations"]) <= {r["id"] for r in d["sources"]} for c in d["claims"]))
            aws.assert_not_called()

    def test_housing_marriage_and_child_evidence_no_model(self):
        ids=("tn-samathuva-vettu-manai","tn-iniya-illam","tn-dharmambal-remarriage","tn-maniammaiyar-widow-daughter","tn-therasa-orphan-marriage","tn-intercaste-marriage","tn-girl-child-protection")
        with patch.dict(os.environ, {"JANMITRA_RECOMMENDATION_GENERATION_ENABLED":"0"}), patch.object(api,"aws_client") as aws:
            for lang in ("en","ta","hi"):
                for ident in ids:
                    r=self.client.post("/recommendation-evidence",json={"scheme_id":ident,"language":lang})
                    self.assertEqual(r.status_code,200)
                    d=r.json()
                    self.assertEqual(d["mode"],"retrieval")
                    self.assertGreaterEqual(len(d["sources"]),4)
                    self.assertTrue(any("docs" in row["id"] for row in d["sources"]))
                    self.assertTrue(all(set(c["citations"]) <= {row["id"] for row in d["sources"]} for c in d["claims"]))
            aws.assert_not_called()

    def test_education_transport_passages_no_model(self):
        ids=("tn-bc-premier-institution","tn-tholkudi-fellowship","tn-free-bicycle","tn-rural-girls-incentive","tn-yasasvi-prematric-girls","tn-mtc-free-student-pass","tn-mtc-college-concession","tn-govt-polytechnic-waiver")
        with patch.dict(os.environ, {"JANMITRA_RECOMMENDATION_GENERATION_ENABLED":"0"}), patch.object(api,"aws_client") as aws:
            for lang in ("en","ta","hi"):
                for ident in ids:
                    r=self.client.post("/recommendation-evidence",json={"scheme_id":ident,"language":lang})
                    self.assertEqual(r.status_code,200)
                    d=r.json()
                    self.assertEqual(d["mode"],"retrieval")
                    self.assertGreaterEqual(len(d["sources"]),4)
                    self.assertTrue(all(set(c["citations"]) <= {row["id"] for row in d["sources"]} for c in d["claims"]))
            aws.assert_not_called()

    def test_farm_and_emergency_health_passages_no_model(self):
        ids=("tn-innuyir-kaappom-48","tn-vetri-illatharasi-home-garden","tn-micro-irrigation","tn-farm-mechanisation")
        with patch.dict(os.environ, {"JANMITRA_RECOMMENDATION_GENERATION_ENABLED":"0"}), patch.object(api,"aws_client") as aws:
            for lang in ("en","ta","hi"):
                for ident in ids:
                    r=self.client.post("/recommendation-evidence",json={"scheme_id":ident,"language":lang})
                    self.assertEqual(r.status_code,200)
                    d=r.json()
                    self.assertEqual(d["mode"],"retrieval")
                    self.assertGreaterEqual(len(d["sources"]),5)
                    self.assertTrue(all(set(c["citations"]) <= {row["id"] for row in d["sources"]} for c in d["claims"]))
            aws.assert_not_called()

    def test_new_official_roster_and_medical_fee_sources(self):
        from backend.evidence import EvidenceQuery, retrieve, recommendation_passages, RecommendationQuery
        for lang in ("en","ta","hi"):
            for ident,topic,expected in (
                ("kl-kasp","eligibility","kl-kasp-epep-route"),
                ("tn-tribal-scholarship","fee","tribal-special-medical-current"),
                ("pm-surya-ghar","eligibility","surya-intake-dec18"),
            ):
                rows=retrieve(EvidenceQuery(scheme_id=ident,topic=topic,language=lang))
                self.assertTrue(any(row["id"]==expected for row in rows),(ident,lang))
                self.assertTrue(any(row["id"]==expected for row in recommendation_passages(RecommendationQuery(scheme_id=ident,language=lang))),(ident,lang))
        self.assertIn("72 lakh",retrieve(EvidenceQuery(scheme_id="pm-surya-ghar",topic="eligibility",language="en"))[0]["text"])

    def test_tribal_legacy_and_bus_evidence_no_model(self):
        ids=("tn-st-prematric","tn-st-girls-incentive","tn-tribal-scholarship","tn-free-laptop","vidiyal-payanam")
        with patch.dict(os.environ, {"JANMITRA_RECOMMENDATION_GENERATION_ENABLED":"0"}), patch.object(api,"aws_client") as aws:
            for lang in ("en","ta","hi"):
                for ident in ids:
                    r=self.client.post("/recommendation-evidence",json={"scheme_id":ident,"language":lang})
                    self.assertEqual(r.status_code,200)
                    d=r.json()
                    self.assertEqual(d["mode"],"retrieval")
                    self.assertGreaterEqual(len(d["sources"]),4)
                    self.assertTrue(all(set(c["citations"]) <= {row["id"] for row in d["sources"]} for c in d["claims"]))
            aws.assert_not_called()

    def test_new_regional_central_grounded_retrieval(self):
        ids=("tg-mahalaxmi-bus","py-disability-scholarship","py-disability-aid",
             "py-old-age-pension","sukanya-samriddhi","scholarship-nsp","stand-up-india")
        with patch.dict(os.environ, {"JANMITRA_RECOMMENDATION_GENERATION_ENABLED": "0"}), patch.object(api, "aws_client") as aws:
            for lang in ("en", "ta", "hi"):
                for ident in ids:
                    r=self.client.post("/recommendation-evidence",json={"scheme_id":ident,"language":lang})
                    self.assertEqual(r.status_code,200)
                    data=r.json()
                    self.assertEqual(data["mode"],"retrieval")
                    self.assertGreaterEqual(len(data["sources"]),2)
                    self.assertTrue(all(row["source_url"].startswith("https://") and row["text"] for row in data["sources"]))
            aws.assert_not_called()


class ExplicitEvidencePriorityTests(unittest.TestCase):
    def test_ranked_main_recommendation_includes_preferred_document_and_status_passages(self):
        from backend.evidence import RecommendationQuery, recommendation_passages, index
        case=[("tn-uyegp","tn-uyegp-dic2025-checklist"),("tn-aabcs","tn-aabcs-dic2025-checklist"),("pm-vishwakarma","pmv-current-registration-target")]
        for lang in ("en","ta","hi"):
            for scheme,expected in case:
                rows=recommendation_passages(RecommendationQuery(scheme_id=scheme,language=lang))
                self.assertIn(expected,[x["id"] for x in rows])
                self.assertLessEqual(len(rows),6)
                source={x["id"]:x for x in index() if x["scheme"]==scheme}
                self.assertTrue(all(x["text"]==source[x["id"]]["summary"][lang] for x in rows))
        for row in index():
            self.assertTrue(set(row.get("preferredTopics",[]))<=set(row["topics"]))

    def test_main_browser_backend_ranked_source_contract_all_schemes(self):
        import subprocess, json
        from pathlib import Path
        from backend.evidence import RecommendationQuery, recommendation_passages
        root=Path(__file__).resolve().parents[1]
        # Run exactly the browser's mainRagRows and compare every scheme/locale
        # with backend recommendation_passages; no network or model invocation.
        js="""const vm=require('node:vm'),fs=require('node:fs');
const c=vm.createContext({window:{},document:{addEventListener(){},getElementById(id){return id==='voice-status-css'?{}:null}},URL,console,setTimeout,clearTimeout});
for(const name of ['config','scheme-expansion','schemes','eligibility','scheme-guides','i18n','scheme-images','tamil-prompts','evidence-index','recommendation-retrieval','citizen-tools','app'])vm.runInContext(fs.readFileSync('frontend/'+name+'.js','utf8'),c);
console.log(JSON.stringify(vm.runInContext('Object.fromEntries(Object.keys(VERIFIED_SCHEMES).map(id=>[id,Object.fromEntries(["en","ta","hi"].map(l=>[l,mainRagRows({retrieval:{passages:JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme===id)}},l).map(r=>r.id)]))]))',c)));"""
        frontend=json.loads(subprocess.check_output(["node","-e",js],cwd=root,text=True))
        self.assertEqual(len(frontend),174)
        for scheme,locales in frontend.items():
            for lang,ids in locales.items():
                backend=[r["id"] for r in recommendation_passages(RecommendationQuery(scheme_id=scheme,language=lang))]
                self.assertEqual(ids,backend,f"{scheme} {lang}")

    def test_anna_bhagya_and_solar_screening_evidence(self):
        from backend.evidence import EvidenceQuery, retrieve, RecommendationQuery, recommendation_passages
        for lang in ("en", "ta", "hi"):
            rows=retrieve(EvidenceQuery(scheme_id="ka-anna-bhagya",topic="eligibility",language=lang))
            self.assertEqual({r["id"] for r in rows},{"ka-ab-roster-note","ka-ab-preliminary-card"})
            rows=retrieve(EvidenceQuery(scheme_id="pm-surya-ghar",topic="eligibility",language=lang))
            self.assertEqual([r["id"] for r in rows],["surya-intake-dec18","surya-cfa-expansion"])
            rec=recommendation_passages(RecommendationQuery(scheme_id="pm-surya-ghar",language=lang))
            self.assertTrue({"surya-intake-dec18","surya-cfa-expansion"} <= {r["id"] for r in rec})
