import openpyxl, os, re
import pypdf

wb = openpyxl.load_workbook('srl_protocol.xlsx', data_only=True)
ws = wb['Página1']

xlsx_list = []
for r in range(3, ws.max_row + 1):
    id_db = ws.cell(r, 1).value
    id_art = ws.cell(r, 2).value
    doi = ws.cell(r, 3).value
    title = ws.cell(r, 4).value
    if id_art is not None:
        raw_doi = str(doi or '').strip()
        m = re.search(r'10\.\d{4,9}/[^\s"<>]+', raw_doi)
        clean_doi = m.group(0).lower().rstrip('.,;:)') if m else raw_doi.lower()
        xlsx_list.append({
            'row': r,
            'id_db': id_db,
            'id_art': int(id_art),
            'raw_doi': raw_doi,
            'clean_doi': clean_doi,
            'title': str(title or '').strip()
        })

pdf_files = sorted([f for f in os.listdir('artigos') if f.endswith('.pdf')])
pdf_data = []

for f in pdf_files:
    m = re.match(r'^(\d+)\s*(.*)\.pdf$', f, re.IGNORECASE)
    pid = int(m.group(1)) if m else None
    
    text = ""
    try:
        reader = pypdf.PdfReader(os.path.join('artigos', f))
        for p in range(min(3, len(reader.pages))):
            t = reader.pages[p].extract_text()
            if t: text += "\n" + t
    except Exception:
        pass

    dois = [d.lower().rstrip('.,;:)') for d in re.findall(r'10\.\d{4,9}/[^\s"<>]+', text)]
    pdf_data.append({
        'filename': f,
        'pid': pid,
        'pdf_title': m.group(2).strip() if m else f,
        'dois': set(dois),
        'text': text[:3000].lower()
    })

# Now let us check each of the 106 xlsx articles:
# Which PDF in artigos/ corresponds to it?
print(f"XLSX count: {len(xlsx_list)}, PDF count: {len(pdf_data)}")

# Map each xlsx article to its corresponding PDF
matches = {}
for x in xlsx_list:
    # 1. Exact DOI match
    matched = None
    if x['clean_doi'].startswith('10.'):
        for p in pdf_data:
            if any(x['clean_doi'] in d or d in x['clean_doi'] for d in p['dois']):
                matched = (p, 'DOI match')
                break
    
    # 2. Same ID match if title/text matches
    if not matched:
        for p in pdf_data:
            if p['pid'] == x['id_art']:
                matched = (p, 'Same ID')
                break
                
    # 3. DOI in text
    if not matched and x['clean_doi'].startswith('10.'):
        for p in pdf_data:
            if x['clean_doi'] in p['text']:
                matched = (p, 'DOI in text')
                break
                
    # 4. Check title keywords
    if not matched:
        # Check against pdf_title
        clean_xt = re.sub(r'[^a-z0-9 ]', ' ', x['title'].lower()).split()
        kw = [w for w in clean_xt if len(w) > 4 and w not in ['multiple', 'intelligences', 'intelligence', 'based', 'learning', 'education', 'system']]
        if kw:
            for p in pdf_data:
                clean_pt = re.sub(r'[^a-z0-9 ]', ' ', p['pdf_title'].lower())
                found = sum(1 for w in kw if w in clean_pt)
                if found >= max(2, len(kw) * 0.7):
                    matched = (p, f'Title keywords ({found}/{len(kw)})')
                    break
                    
    matches[x['id_art']] = matched

missing = []
different_id = []
exact = []

for x in xlsx_list:
    m = matches[x['id_art']]
    if m is None:
        missing.append(x)
    else:
        p, reason = m
        if p['pid'] != x['id_art']:
            different_id.append((x, p, reason))
        else:
            exact.append((x, p, reason))

print("\n" + "="*80)
print(f"RESULTS: {len(exact)} exact ID matches, {len(different_id)} different ID matches, {len(missing)} MISSING")
print("="*80)

print("\n--- ARTICLES WITH DIFFERENT ID ---")
for x, p, reason in different_id:
    print(f"XLSX ID: {x['id_art']:3d}  -->  PDF ID: {p['pid']:3d} | File: {p['filename']}")
    print(f"   XLSX Title: {x['title']}")
    print(f"   Reason: {reason}")

print("\n--- MISSING ARTICLES ---")
for x in missing:
    print(f"XLSX ID: {x['id_art']:3d} | ID_DB: {x['id_db']} | DOI: {x['raw_doi']}")
    print(f"   Title: {x['title']}")
