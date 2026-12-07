var DN_INDEX = [
  {t: "Home", u: "index.html", k: "home welcome town hall del norte", d: "Town of Del Norte, Colorado. A community rooted in the San Luis Valley."},
  {t: "Pay a Bill", u: "utilities.html#pay", k: "pay water bill doxo colorado portal payment", d: "Official Colorado payment portal only. Do not pay through DOXO.com."},
  {t: "Utilities and rates", u: "utilities.html", k: "water sewer rates base fee tap meter improvement", d: "Water and sewer rates from the Town Fee Schedule, with tap and meter fees."},
  {t: "Watering days", u: "utilities.html", k: "watering north south highway 160 days times friday parks", d: "North of Highway 160: Monday, Wednesday, Saturday. South: Tuesday, Thursday, Sunday."},
  {t: "Public Works", u: "utilities.html", k: "public works streets snow cemetery town shop", d: "Water, sewer, streets, snow removal, and the Del Norte Cemetery. Town Shop, 150 Oak Street."},
  {t: "Permits and fees", u: "permits.html", k: "permit license zoning building county business license fee", d: "Site Zoning Verification first, then Rio Grande County Building Department."},
  {t: "Form Center", u: "permits.html", k: "forms clerk utilities permits public works boards", d: "Forms by department: Town Clerk, Utilities, Permits, Public Works, Boards."},
  {t: "Town Meetings", u: "meetings.html", k: "town board planning commission agenda minutes video", d: "Town Board second Wednesday, 6 p.m. Planning Commission third Tuesday, 5 p.m."},
  {t: "Town Calendar", u: "meetings.html#calendar", k: "calendar december 2026 meetings dates", d: "December 2026 calendar. Board and Planning Commission dates by Town cadence."},
  {t: "Government and staff", u: "government.html", k: "town hall staff administrator clerk treasurer board police", d: "Town Hall offices and contacts, from the Town Administrator to Public Works and Police."},
  {t: "Municipal Code", u: "government.html#code", k: "code ordinances municode records", d: "Municipal Code through the Municode Library. Ordinances, resolutions, records requests."},
  {t: "Jobs and boards", u: "government.html#jobs", k: "jobs employment letters of interest planning commission arts", d: "Town employment and letters of interest for the Planning Commission and Public Arts Commission."},
  {t: "Economic development and parks", u: "government.html#development", k: "riverfront riverwalk comprehensive plan business parks", d: "Riverfront access, the Comprehensive Plan, and business basics for Del Norte."},
  {t: "Budgets, bids, and reports", u: "government.html#transparency", k: "budget financial bids rfps reports", d: "Annual budget, financial reports, fee schedule, and water quality reports."},
  {t: "Emergency hub", u: "government.html#emergency", k: "emergency alerts fire roads recovery boil water disaster", d: "Alerts, fire restrictions, road conditions, and recovery resources."},
  {t: "Report an Issue", u: "report.html", k: "report pothole water leak sewer street snow sidewalk", d: "Report water, sewer, street, or snow problems to Public Works with a tracking number."},
  {t: "My Del Norte portal", u: "portal.html", k: "portal account statements autopay paperless sign in", d: "Utility account in one place: statements, autopay, and paperless billing."},
  {t: "Text Alerts", u: "alerts.html", k: "text alerts signup delnorte short code keywords", d: "Street closures, water line breaks, meeting notices, and emergency alerts by text."},
  {t: "Contact Town Hall", u: "government.html#contact", k: "contact town hall email phone address message", d: "Town Hall, 140 Spruce Street, PO Box 249, Del Norte, CO 81132. Phone 719-657-2708."},
  {t: "News: Tribute to our local veterans", u: "index.html", k: "veterans grand avenue banners november", d: "Grand Avenue lined with commemorative banners for Veterans Day."},
  {t: "News: Water quality reports", u: "index.html", k: "water quality reports 2024 2025 compliance", d: "Annual water quality reports, 2024 and 2025, with the Water Line Compliance Notice."},
  {t: "News: Comprehensive Plan update", u: "index.html", k: "comprehensive plan public meeting november 17", d: "Rio Grande County and Town of Del Norte Comprehensive Plan community input session."},
  {t: "Frequently asked questions", u: "proposal.html", k: "faq questions how do i pay watering days permit records", d: "How to pay a bill, when the Board meets, watering days, permits, and records."},
  {t: "Espa\u00f1ol", u: "espanol.html", k: "espanol spanish pagar factura reuniones reportar", d: "Informaci\u00f3n del Ayuntamiento en espa\u00f1ol: pagos, reuniones, reportes y emergencias."}
];

function dnSearch(q) {
  var words = q.toLowerCase().split(/\s+/).filter(function (w) { return w.length > 1; });
  if (!words.length) return [];
  return DN_INDEX.map(function (e) {
    var score = 0;
    words.forEach(function (w) {
      if (e.t.toLowerCase().indexOf(w) >= 0) score += 3;
      if (e.k.indexOf(w) >= 0) score += 2;
      if (e.d.toLowerCase().indexOf(w) >= 0) score += 1;
    });
    return {e: e, score: score};
  }).filter(function (r) { return r.score > 0; })
    .sort(function (a, b) { return b.score - a.score; })
    .map(function (r) { return r.e; });
}

function dnRender() {
  var params = new URLSearchParams(window.location.search);
  var q = (params.get('q') || '').trim();
  var input = document.getElementById('q');
  var box = document.getElementById('results');
  var head = document.getElementById('resultHead');
  if (input) input.value = q;
  if (!q) {
    head.textContent = 'Search the Town site';
    box.innerHTML = '<p>Try <strong>water bill</strong>, <strong>permits</strong>, <strong>meetings</strong>, or <strong>watering days</strong>.</p>';
    return;
  }
  var hits = dnSearch(q);
  head.textContent = hits.length + (hits.length === 1 ? ' result' : ' results') + ' for "' + q + '"';
  if (!hits.length) {
    box.innerHTML = '<p>No results in this demonstration for "' + q.replace(/</g, '&lt;') + '". Try <strong>water bill</strong>, <strong>permits</strong>, <strong>meetings</strong>, or <strong>watering days</strong>.</p>';
    return;
  }
  box.innerHTML = hits.map(function (e) {
    return '<div class="result"><div class="crumb2">' + e.u.split('#')[0].replace('.html', '') + '</div>' +
      '<h3><a href="' + e.u + '">' + e.t + '</a></h3><p>' + e.d + '</p></div>';
  }).join('');
}
document.addEventListener('DOMContentLoaded', dnRender);
