import openpyxl, os, re
import pypdf

# Load xlsx
wb = openpyxl.load_workbook('srl_protocol.xlsx', data_only=True)
ws = wb['Página1']

xlsx_rows = []
for r in range(3, ws.max_row + 1):
    id_db = ws.cell(r, 1).value
    id_art = ws.cell(r, 2).value
    doi = ws.cell(r, 3).value
    title = ws.cell(r, 4).value
    if id_art is not None:
        raw_doi = str(doi or '').strip()
        m = re.search(r'10\.\d{4,9}/[^\s"<>]+', raw_doi)
        clean_doi = m.group(0).lower().rstrip('.,;:)') if m else raw_doi.lower()
        xlsx_rows.append({
            'row': r,
            'id_db': id_db,
            'id_art': int(id_art),
            'raw_doi': raw_doi,
            'clean_doi': clean_doi,
            'title': str(title or '').strip()
        })

# Load PDFs
files = sorted(os.listdir('artigos'))
pdf_files = [f for f in files if f.endswith('.pdf')]

pdf_info = []
for f in pdf_files:
    m = re.match(r'^(\d+)\s*(.*)\.pdf$', f, re.IGNORECASE)
    pdf_id = int(m.group(1)) if m else None
    
    # Read text
    text = ""
    try:
        reader = pypdf.PdfReader(os.path.join('artigos', f))
        for p in range(min(2, len(reader.pages))):
            t = reader.pages[p].extract_text()
            if t: text += "\n" + t
    except Exception:
        pass

    dois = [d.lower().rstrip('.,;:)') for d in re.findall(r'10\.\d{4,9}/[^\s"<>]+', text)]
    pdf_info.append({
        'filename': f,
        'pdf_id': pdf_id,
        'dois': set(dois),
        'text_sample': text[:2000].lower()
    })

# Check each xlsx row
print("MAPPING STATUS FOR ALL 106 XLSX ROWS:")
missing_rows = []
remapped_rows = []
direct_rows = []

for x in xlsx_rows:
    id_art = x['id_art']
    clean_doi = x['clean_doi']
    
    matched_pdf = None
    reason = None
    
    # 1. Exact DOI match
    if clean_doi.startswith('10.'):
        for p in pdf_info:
            if any(clean_doi in d or d in clean_doi for d in p['dois']):
                matched_pdf = p
                reason = "DOI exact match"
                break
    
    # 2. If not matched, check if DOI or title appears in PDF text
    if not matched_pdf and clean_doi.startswith('10.'):
        for p in pdf_info:
            if clean_doi in p['text_sample']:
                matched_pdf = p
                reason = "DOI in text sample"
                break
                
    # 3. Check PDF with same ID
    if not matched_pdf:
        for p in pdf_info:
            if p['pdf_id'] == id_art:
                matched_pdf = p
                reason = "Same ID prefix"
                break

    # 4. Check title keywords in PDF filenames
    if not matched_pdf:
        # keywords from title
        clean_t = re.sub(r'[^a-z0-9 ]', ' ', x['title'].lower())
        words = [w for w in clean_t.split() if len(w) > 3 and w not in ['multiple', 'intelligences', 'intelligence', 'based', 'using', 'with', 'from', 'that']]
        if len(words) >= 2:
            for p in pdf_info:
                p_clean = re.sub(r'[^a-z0-9 ]', ' ', p['filename'].lower())
                matches = sum(1 for w in words if w in p_clean)
                if matches >= max(2, len(words) * 0.6):
                    matched_pdf = p
                    reason = f"Keyword match in filename ({matches}/{len(words)})"
                    break

    if matched_pdf:
        if matched_pdf['pdf_id'] == id_art:
            direct_rows.append((x, matched_pdf, reason))
        else:
            remapped_rows.append((x, matched_pdf, reason))
    else:
        missing_rows.append(x)

print(f"\nDirect matches (same ID): {len(direct_rows)}")
print(f"Remapped matches (different ID): {len(remapped_rows)}")
print(f"Missing articles: {len(missing_rows)}")

print("\n" + "="*80)
print("REMAPPED ARTICLES (DIFFERENT ID IN XLSX vs PDF FILENAME):")
print("="*80)
for x, p, reason in remapped_rows:
    print(f"XLSX ID {x['id_art']:3d} -> PDF ID {str(p['pdf_id']):3s} | XLSX Title: '{x['title'][:50]}' | PDF: '{p['filename']}' ({reason})")

print("\n" + "="*80)
print("MISSING ARTICLES (NO CORRESPONDING PDF FOUND):")
print("="*80)
for x in missing_rows:
    print(f"XLSX ID {x['id_art']:3d} | ID_DB: {x['id_db']} | DOI: {x['raw_doi']} | Title: '{x['title']}'")
