"""Mobile-first wizard, actual recommendation & guide navigation in three languages.
No network, real microphone or paid model calls."""
import os
from playwright.sync_api import sync_playwright
BASE=os.getenv('JANMITRA_TEST_URL','http://127.0.0.1:5500/')
W=[320,360,390,430,768,1280]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('JANMITRA_TEST_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 for lang in ['en','ta','hi']:
  for width in W:
   page=b.new_page(viewport={'width':width,'height':844})
   errors=[]
   page.on('pageerror',lambda err:errors.append(str(err)))
   page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
   page.goto(BASE,wait_until='domcontentloaded')
   page.evaluate("lang=>{selectLanguage(lang);stopSpeech()}",lang)
   def fit(stage):
    page.evaluate('document.fonts.ready')
    dims=page.evaluate("({w:innerWidth,scroll:document.documentElement.scrollWidth,fab:document.getElementById('chatbot-fab').getBoundingClientRect().height})")
    assert dims['scroll']<=dims['w']+2,(lang,width,stage,dims)
    assert 40<=dims['fab']<=64,(lang,width,stage,dims)
   fit('home')
   for card in page.locator('.language-card').all():
    assert card.bounding_box()['height']>=84,(lang,width,'language touch target')
    assert card.locator('.lang-card-native').evaluate("n=>parseFloat(getComputedStyle(n).fontSize)>=18"),(lang,width,'language text size')
   page.locator('#home-explore-btn').click()
   assert page.locator('#local-scheme-catalog').is_visible()
   page.locator('#local-scheme-catalog input[type=search]').fill('vishwakarma')
   assert page.locator('#local-scheme-catalog .catalog-card').count()==1
   page.locator('#home-catalog-disclosure > summary').click()
   page.locator('#font-larger').click()
   assert page.evaluate("parseFloat(getComputedStyle(document.documentElement).fontSize)")>16
   fit('larger text')
   page.locator('#font-smaller').click()
   page.locator('#start-btn').click()
   page.locator('#voice-mode-btn').click()
   fit('voice')
   page.locator('#manual-mode-btn').click()
   assert page.locator('#wizard-basic').is_visible()
   assert not page.locator('#wizard-optional').is_visible()
   page.locator('#wizard-next').click()
   assert page.locator('#wizard-basic').is_visible(),'required values must not be skipped'
   page.locator('#input-age').fill('21')
   for key,val in [('gender','female'),('occupation','student'),('state','Tamil Nadu')]:
    page.locator('#input-'+key).select_option(val)
   fit('basic')
   page.locator('#wizard-next').click()
   assert page.locator('#wizard-optional').is_visible()
   assert page.locator('#input-govtschool').is_visible()
   assert not page.locator('#input-handloomcoopmember').is_visible()
   assert page.locator('#input-year option[value=""]').text_content()=={'en':'Choose...','ta':'தேர்வு செய்யுங்கள்','hi':'चुनें'}[lang]
   page.locator('#input-income').fill('200000')
   page.locator('#wizard-back').click()
   assert page.locator('#input-age').input_value()=='21'
   page.locator('#wizard-next').click()
   assert page.locator('#input-income').input_value()=='200000'
   fit('optional')
   page.locator('#wizard-skip-top' if width<=430 else '#wizard-skip').click()
   assert page.locator('#wizard-review').is_visible()
   assert '200000' in page.locator('#wizard-review-list').inner_text()
   fit('review')
   page.locator('#form-submit-btn').click()
   page.locator('#eligible-title-page4').wait_for(timeout=20000)
   assert page.evaluate('analysisResults.profile.annualFamilyIncome')==200000
   assert page.evaluate('analysisResults.profile.govtSchoolHistory') is None
   assert page.locator('#main-rag-demo-key').count()==0
   assert page.locator('#eligible-cards-page4 .personalized-scheme-card').count()>0
   assert page.locator('.scheme-summary-explainer').is_visible()
   assert page.locator('.scheme-result-summary > div').count()==3
   assert page.evaluate("document.querySelector('.scheme-summary-explainer').nextElementSibling.className")=='scheme-result-summary'
   assert page.evaluate("(()=>{const counts=[...document.querySelectorAll('.scheme-result-summary strong')].map(x=>Number(x.textContent));return counts[0]+counts[1]===document.querySelectorAll('#eligible-cards-page4 .personalized-scheme-card').length})()")
   assert page.evaluate("document.getElementById('eligible-cards-page4').compareDocumentPosition(document.getElementById('main-recommendation-rag')) & Node.DOCUMENT_POSITION_FOLLOWING")
   for figure in page.locator('#eligible-cards-page4 .scheme-official-figure').all():
    assert figure.evaluate("f=>f.previousElementSibling.matches('.scheme-card-name') && (f.nextElementSibling.matches('.scheme-website-link') ? f.nextElementSibling.nextElementSibling.matches('.scheme-result-status') : f.nextElementSibling.matches('.scheme-result-status'))"),(lang,width)
    assert figure.evaluate("f=>{const i=f.querySelector('img'), c=f.querySelector('figcaption'); return (f.classList.contains('scheme-document-figure')? i.getBoundingClientRect().height<=89 : Math.abs(i.getBoundingClientRect().width-f.getBoundingClientRect().width)<2) && c.getBoundingClientRect().top>=i.getBoundingClientRect().bottom-1 && getComputedStyle(i).objectFit==='contain'}"),(lang,width)
   assert page.locator('#app-header #chatbot-fab').count()==1
   assert page.evaluate("document.getElementById('chatbot-fab').getBoundingClientRect().bottom<=document.getElementById('app-header').getBoundingClientRect().bottom+1")
   fit('results')
   page.locator('#eligible-cards-page4 .scheme-guide-button').first.click()
   assert page.locator('#guide-choose').is_visible()
   assert page.locator('#page-5 input[type=password]').count()==0
   fit('guide')
   assert not errors,(lang,width,errors)
   print(f'PASS {lang} {width}px: home, voice, basic, optional, review, results, guide; no horizontal overflow',flush=True)
   page.close()
 b.close()
