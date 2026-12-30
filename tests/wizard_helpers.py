"""Drive real user-facing progressive form controls in existing browser tests."""
def optional_step(page):
    if page.locator('#wizard-basic').is_visible():
        page.locator('#wizard-next').click()
    assert page.locator('#wizard-optional').is_visible()

def submit_wizard(page):
    if page.locator('#wizard-basic').is_visible():
        page.locator('#wizard-next').click()
    if page.locator('#wizard-optional').is_visible():
        page.locator('#wizard-next').click()
    assert page.locator('#wizard-review').is_visible()
    page.locator('#form-submit-btn').click()

def set_basic_on_optional(page, key, value):
    page.locator('#wizard-back').click()
    page.locator('#input-'+key).select_option(value)
    optional_step(page)
