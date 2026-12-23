import os, re

CHEM = os.path.expanduser("~/Chemistry")
html_path = os.path.join(CHEM, "ChemistryTest.html")

with open(html_path, encoding="utf-8") as f:
    h = f.read()

print("=" * 70)
print("1. ALL getSectionQuestions definitions / assignments")
print("=" * 70)
for m in re.finditer(r'(?:function\s+getSectionQuestions|getSectionQuestions\s*=\s*(?:function|window))', h):
    line_no = h[:m.start()].count('\n') + 1
    snippet = h[m.start():m.start()+500]
    print(f"\n--- Line {line_no} ---")
    print(snippet[:500])

print("\n" + "=" * 70)
print("2. ALL window.getSectionQuestions references")
print("=" * 70)
for m in re.finditer(r'window\.getSectionQuestions', h):
    line_no = h[:m.start()].count('\n') + 1
    print(f"Line {line_no}: {h[max(0,m.start()-60):m.end()+60].replace(chr(10),' ')}")

print("\n" + "=" * 70)
print("3. Does custom quiz override ever get restored?")
print("=" * 70)
# Look for _customQuizOrigGet restore
for m in re.finditer(r'_customQuizOrigGet', h):
    line_no = h[:m.start()].count('\n') + 1
    print(f"Line {line_no}: {h[max(0,m.start()-40):m.end()+80].replace(chr(10),' ')}")

print("\n" + "=" * 70)
print("4. When does _customQuiz get set to null?")
print("=" * 70)
for m in re.finditer(r'_customQuiz\s*=\s*null', h):
    line_no = h[:m.start()].count('\n') + 1
    print(f"Line {line_no}: {h[max(0,m.start()-40):m.end()+60].replace(chr(10),' ')}")

print("\n" + "=" * 70)
print("5. renderQuestions — how does it get qs and what does it do with AI?")
print("=" * 70)
# Find the main renderQuestions
m = re.search(r'function renderQuestions\s*\(\)\s*\{', h)
if m:
    # Find matching closing brace
    depth = 0
    start = m.end()
    end = start
    for i in range(start, len(h)):
        if h[i] == '{': depth += 1
        elif h[i] == '}':
            depth -= 1
            if depth == 0:
                end = i
                break
    body = h[m.start():end+1]
    # Show key lines
    for line in body.split('\n'):
        if any(kw in line for kw in ['getSectionQuestions', 'aiData', 'currentTab', 'userAnswers', 'sectionSubmitted', 'sectionScores']):
            print("  ", line.strip()[:200])

print("\n" + "=" * 70)
print("6. ALL switchTab definitions")
print("=" * 70)
for m in re.finditer(r'(?:function\s+switchTab|switchTab\s*=\s*(?:function|window))', h):
    line_no = h[:m.start()].count('\n') + 1
    snippet = h[m.start():m.start()+400]
    print(f"\n--- Line {line_no} ---")
    print(snippet[:400])

print("\n" + "=" * 70)
print("7. Are there any recent patches that might touch AI?")
print("=" * 70)
for kw in ['AI TAB', 'AI tab', 'ai_fallback', 'renderAIFallback']:
    for m in re.finditer(kw, h):
        line_no = h[:m.start()].count('\n') + 1
        print(f"  Line {line_no}: ...{h[max(0,m.start()-30):m.end()+30]}...")
