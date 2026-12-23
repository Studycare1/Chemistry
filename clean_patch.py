import os, re, subprocess, time

CHEM = os.path.expanduser("~/Chemistry")
html_path = os.path.join(CHEM, "ChemistryTest.html")

with open(html_path, encoding="utf-8") as f:
    h = f.read()

# Add helper + daily + mock patches as a SEPARATE <script> block BEFORE </body>
helper_block = '''
<script>
// ══════════════════════════════════════════════════════════
// REAL QUESTION FILTER + DAILY + MOCK PATCH
// ══════════════════════════════════════════════════════════
(function() {
  window._isRealPyqQ = function(q) {
    if (!q || !q.q || !Array.isArray(q.o) || q.o.length !== 4) return false;
    const t = String(q.q).toLowerCase();
    if (t.includes('[placeholder]') || t.includes('placeholder') || t.includes('yahan aayega')) return false;
    if ((q.o || []).some(o => String(o || '').toLowerCase().includes('placeholder'))) return false;
    if (!q.a || !['A','B','C','D'].includes(String(q.a).toUpperCase())) return false;
    return true;
  };
  window._isRealAiQ = window._isRealPyqQ;
  window._collectAllRealPyq = function() {
    const out = [];
    if (typeof pyqData !== 'undefined' && pyqData) {
      for (const chKey in pyqData) {
        const ch = pyqData[chKey];
        if (!ch) continue;
        ['sectionA','sectionB','sectionC','sectionD'].forEach(sec => {
          if (ch[sec] && Array.isArray(ch[sec].questions)) {
            ch[sec].questions.forEach((q, idx) => {
              if (!window._isRealPyqQ(q)) return;
              out.push(Object.assign({}, q, { _chKey: chKey, _chTitle: ch.title || chKey, _sec: sec, _idx: idx, _fromAI: false }));
            });
          }
        });
      }
    }
    return out;
  };
  window._collectAllRealAi = function() {
    const out = [];
    if (typeof aiData !== 'undefined' && aiData) {
      for (const chKey in aiData) {
        const ch = aiData[chKey];
        if (!ch || !Array.isArray(ch.questions)) continue;
        const title = (pyqData && pyqData[chKey] && pyqData[chKey].title) ? pyqData[chKey].title : (ch.title || chKey);
        ch.questions.forEach((q, idx) => {
          if (!window._isRealAiQ(q)) return;
          out.push(Object.assign({}, q, { _chKey: chKey, _chTitle: title, _sec: 'ai', _idx: idx, _fromAI: true }));
        });
      }
    }
    return out;
  };
  window._shuffleArr = function(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  window._dedupeByQ = function(arr) {
    const seen = new Set(); const out = [];
    for (const it of arr) {
      const k = (it.q || '').trim().toLowerCase();
      if (!k || seen.has(k)) continue;
      seen.add(k); out.push(it);
    }
    return out;
  };

  window.autoInitDailyQuiz = function() {
    try {
      const today = new Date().toDateString();
      let cached = null;
      try { cached = JSON.parse(localStorage.getItem('studycare_chem_daily_cache') || 'null'); } catch(_) {}
      if (cached && cached.date === today && Array.isArray(cached.questions) && cached.questions.length > 0) {
        const bad = cached.questions.some(q => !window._isRealPyqQ(q));
        if (!bad) { window._dailyData = cached; return; }
        localStorage.removeItem('studycare_chem_daily_cache');
      }
      let allPyq = window._collectAllRealPyq();
      allPyq = window._dedupeByQ(allPyq);
      allPyq = window._shuffleArr(allPyq);
      const dailyQs = allPyq.slice(0, Math.min(20, allPyq.length));
      window._dailyData = { date: today, questions: dailyQs, ts: Date.now() };
      try { localStorage.setItem('studycare_chem_daily_cache', JSON.stringify(window._dailyData)); } catch(_) {}
      console.log('✅ Daily from real PYQ:', dailyQs.length);
    } catch(e) { console.error(e); }
  };

  window._runMockTestNow = function() {
    try {
      let pyqAll = window._shuffleArr(window._dedupeByQ(window._collectAllRealPyq()));
      let aiAll = window._shuffleArr(window._dedupeByQ(window._collectAllRealAi()));
      const pickedPyq = pyqAll.slice(0, Math.min(49, pyqAll.length));
      const pickedAI = aiAll.slice(0, Math.min(21, aiAll.length));
      let mockQs = pickedPyq.concat(pickedAI);
      if (mockQs.length < 70 && pyqAll.length > pickedPyq.length) {
        mockQs = mockQs.concat(pyqAll.slice(pickedPyq.length, pickedPyq.length + (70 - mockQs.length)));
      }
      if (mockQs.length < 70 && aiAll.length > pickedAI.length) {
        mockQs = mockQs.concat(aiAll.slice(pickedAI.length, pickedAI.length + (70 - mockQs.length)));
      }
      mockQs = window._shuffleArr(mockQs);
      console.log('🎯 Mock: ' + mockQs.length + ' Qs (PYQ=' + pickedPyq.length + ', AI=' + pickedAI.length + ')');
      if (typeof startCustomQuiz === 'function') {
        startCustomQuiz('mock', mockQs, '📝 Mock Test (70 Qs)');
        window._mockTest = { totalAllowed: 70, maxAttempts: 35, attempts: 0, autoSubmitted: false };
      } else {
        alert('Quiz engine not ready.');
      }
    } catch(e) { console.error(e); alert('Mock error: ' + e.message); }
  };
})();
</script>
'''

# Insert before </body>
if 'REAL QUESTION FILTER + DAILY + MOCK PATCH' not in h:
    last_body = h.rfind('</body>')
    if last_body != -1:
        h = h[:last_body] + helper_block + "\n" + h[last_body:]
        print("✅ Helper block inserted before </body>")
    else:
        print("⚠️ No </body> found")

# Bump cache
new_v = str(int(time.time()))
h = re.sub(r'questions\.js\?v=\d+', f'questions.js?v={new_v}', h)
h = re.sub(r'ai_questions\.js\?v=\d+', f'ai_questions.js?v={new_v}', h)

with open(html_path, "w", encoding="utf-8") as f:
    f.write(h)

# Verify ALL scripts
scripts = re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>', h)
all_ok = True
for i, s in enumerate(scripts):
    if len(s.strip()) < 30: continue
    tmp = os.path.join(CHEM, "_s.js")
    with open(tmp, "w", encoding="utf-8") as f: f.write(s)
    r = subprocess.run(["node", "--check", tmp], capture_output=True, text=True)
    os.remove(tmp)
    if r.returncode != 0:
        print(f"❌ Block #{i} error: {r.stderr[:300]}")
        all_ok = False
if all_ok:
    print("✅ ALL script blocks OK")

if not all_ok:
    print("⚠️ Fix syntax before commit")
    raise SystemExit(1)

os.chdir(CHEM)
subprocess.run(["git", "add", "ChemistryTest.html"], check=True)
subprocess.run(["git", "commit", "-m", f"Daily + Mock patch as separate script block (fix syntax) + cache v={new_v}"], check=True)
subprocess.run(["git", "push", "origin", "main"], check=True)
print("🚀 Pushed!")
