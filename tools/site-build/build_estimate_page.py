#!/usr/bin/env python3
"""Build /estimate/index.html: the Free estimate page, a short request form on the standard site layout.
This is the one lead form; every "Free estimate" button on the site points here.
Usage: python3 tools/site-build/build_estimate_page.py   (run from anywhere)"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import template as T

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

body = f'''    <section class="page-header">
        <div class="container">
            <div class="breadcrumb">
                <a href="/">Home</a><span>/</span>
                <span class="current">Free Estimate</span>
            </div>
            <h1>Free Estimate</h1>
            <p>Four quick fields. We call you, walk the site with you, tell you what we'd do, and put a fixed price in writing.</p>
        </div>
    </section>

    <section class="service-detail-section">
        <div class="container">
            <div class="service-detail-grid">
                <div class="service-detail-content">
                    <form id="estimate-form" name="site-visit-request" method="POST" action="/thank-you" data-netlify="true" netlify-honeypot="bot-field" class="bid-intake">
                        <input type="hidden" name="form-name" value="site-visit-request">
                        <p class="hidden-field" hidden><label>Don't fill this out: <input name="bot-field"></label></p>
                        <input type="hidden" name="source" value="free-estimate">
                        <input type="hidden" name="utmSource" id="est-h-utm-source">
                        <input type="hidden" name="utmMedium" id="est-h-utm-medium">
                        <input type="hidden" name="utmCampaign" id="est-h-utm-campaign">
                        <input type="hidden" name="utmContent" id="est-h-utm-content">

                        <div class="form-group">
                            <label for="est-name">Name</label>
                            <input type="text" id="est-name" name="name" class="bid-input" required autocomplete="name">
                        </div>
                        <div class="form-group">
                            <label for="est-phone">Phone</label>
                            <input type="tel" id="est-phone" name="phone" class="bid-input" required autocomplete="tel" inputmode="tel">
                        </div>
                        <div class="form-group">
                            <label for="est-address">Property address or town</label>
                            <input type="text" id="est-address" name="address" class="bid-input" required autocomplete="street-address" placeholder="e.g. 1204 W Broadway, Columbia">
                        </div>
                        <div class="form-group">
                            <label for="est-notes">Tell us a bit about the project</label>
                            <textarea id="est-notes" name="notes" class="bid-input" rows="4" required placeholder="What's coming out, roughly how big, and what you want left when we're done."></textarea>
                        </div>
                        <div class="form-group">
                            <label class="consent">
                                <input type="checkbox" name="sms_consent" value="yes" required>
                                <span>I agree that ATLAS Demolition &amp; Site Work may contact me about my project by phone call and text message at the number I provided, including calls and texts placed with automated technology or an artificial or prerecorded voice. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of any purchase. Prefer not to agree? Call us at <a href="{T.PHONE_TEL}">{T.PHONE}</a>. See our <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a> and <a href="/terms" target="_blank" rel="noopener">Terms</a>. <span aria-hidden="true">*</span></span>
                            </label>
                        </div>
                        <button type="submit" class="btn btn-primary btn-lg" style="width:100%">Request a Free Estimate</button>
                        <p class="bid-disclaimer" style="margin-top:14px">No obligation. We'll call to set up the site visit, then send a fixed price in writing. Disposal is billed at actual tonnage.</p>
                    </form>

                    <div class="estimate-covers" style="margin-top:40px">
                        <h2>What the free estimate covers</h2>
                        <p>The estimate is a site visit and a written bid. It costs nothing and you are not committed to anything. We look at the structure or the concrete, measure it, check truck and equipment access, and ask what you want left when we're done: bare graded dirt, a gravel pad, or new concrete or asphalt.</p>
                        <p>The written bid gives a fixed price for labor and equipment. Disposal is billed at actual tonnage from the scale tickets, so you pay for what was hauled and nothing more. Permits, utility disconnects and an asbestos inspection are listed on the bid when the job needs them.</p>
                        <h2>What we bid</h2>
                        <ul>
                            <li><a href="/demolition/structural/">House, garage and barn demolition</a>, <a href="/demolition/mobile-home-removal/">mobile home removal</a> and <a href="/demolition/commercial/">commercial demolition</a></li>
                            <li><a href="/demolition/interior-selective/">Interior and selective demolition</a></li>
                            <li><a href="/concrete/concrete-removal/">Concrete removal</a>, <a href="/concrete/driveway-replacement/">driveway replacement</a> and <a href="/concrete/parking-lot-removal/">parking lot removal and replacement</a></li>
                            <li>Backfill, grading and pad prep as part of a demolition or concrete job</li>
                        </ul>
                        <h2>Where we work</h2>
                        <p>Columbia and about 45 minutes out: Jefferson City, Fulton, Moberly, Fayette, Boonville, Ashland and the towns between. See the <a href="/service-areas">service areas</a> page for the full list.</p>
                    </div>
                </div>

                <div class="service-sidebar">
                    <div class="sidebar-card">
                        <h4>What happens next</h4>
                        <ul class="sidebar-services">
                            <li><span style="display:block;padding:8px 0">1. We call you to set up the visit.</span></li>
                            <li><span style="display:block;padding:8px 0">2. Site visit. We measure, check access and the base or foundation.</span></li>
                            <li><span style="display:block;padding:8px 0">3. Fixed price in writing, with the put-back option if you want it.</span></li>
                        </ul>
                    </div>
                    <div class="sidebar-card">
                        <h4>Rather talk?</h4>
                        <a href="{T.PHONE_TEL}" class="btn btn-primary" style="width:100%">Call {T.PHONE}</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
'''

UTM_SCRIPT = '    <script>document.addEventListener("DOMContentLoaded",function(){var p=new URLSearchParams(location.search);[["utm_source","est-h-utm-source"],["utm_medium","est-h-utm-medium"],["utm_campaign","est-h-utm-campaign"],["utm_content","est-h-utm-content"]].forEach(function(x){var e=document.getElementById(x[1]);if(e&&p.get(x[0]))e.value=p.get(x[0]);});});</script>'

# On submit: report the conversion and send a copy to the ATLAS Leads app. The native Netlify form post
# (to /thank-you) carries on in parallel and is the record.
LEAD_SCRIPT = '''    <script>
    (function() {
      var form = document.getElementById('estimate-form');
      if (!form) return;
      form.addEventListener('submit', function() {
        try {
          if (typeof gtag === 'function') {
            gtag('event', 'consultation_submit', { page_path: location.pathname });
            gtag('event', 'generate_lead', { page_path: location.pathname });
          }
          var fd = new FormData(form);
          var v = function(k) { return String(fd.get(k) || '').trim(); };
          if (window.atlasLeads) window.atlasLeads.send({
            form_name: 'estimate_consultation', name: v('name'), phone: v('phone'), address: v('address'),
            property: v('address'), message: v('notes'), sms_consent: v('sms_consent'), source: v('source')
          });
        } catch (e) {}
      });
    })();
    </script>
'''

html = T.page(
    path="/estimate/", layout="custom",
    title="Free Estimate | ATLAS Demolition, Columbia MO",
    meta="Free on-site estimate for demolition, concrete and parking lot work in Columbia and Mid-Missouri. We walk the site, then put a fixed price in writing.",
    keywords="demolition estimate Columbia MO, free demolition estimate, concrete removal estimate, parking lot replacement estimate",
    h1="", subtitle="", crumbs=[["/", "Home"], ["/estimate/", "Free Estimate"]], body=body, faqs=[],
    og_image="/images/house-demolition-teardown-excavator.jpg",
    extra_head=UTM_SCRIPT,
)
main_js = '    <script src="/js/main.js'
assert main_js in html
html = html.replace(main_js, '    <script src="/js/atlas-leads.js?v=20261110a"></script>\n' + main_js, 1)
html = html.replace("</body>", LEAD_SCRIPT + "</body>", 1)
os.makedirs(f"{REPO}/estimate", exist_ok=True)
open(f"{REPO}/estimate/index.html", "w").write(html)
print("estimate/index.html", len(html), "divs", html.count("<div"), html.count("</div>"))
