import openpyxl, os, re
import pypdf
from difflib import SequenceMatcher

def clean_text(s):
    if not s: return ''
    s = s.lower()
    s = re.sub(r'[^a-z0-9]', ' ', s)
    return ' '.join(s.split())

def extract_doi_from_text(text):
    if not text: return []
    # Pattern for DOI: 10.\d{4,9}/[-._;()/:A-Za-z0-9]+
    matches = re.findall(r'10\.\d{4,9}/[^\s"<>]+', text)
    cleaned = []
    for m in matches:
        m = m.rstrip('.,;:)')
        cleaned.append(m.lower())
    return cleaned

# 1. Read xlsx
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
        # clean doi if it has url
        clean_doi = raw_doi
        m = re.search(r'10\.\d{4,9}/[^\s"<>]+', raw_doi)
        if m:
            clean_doi = m.group(0).lower().rstrip('.,;:)')
        else:
            clean_doi = raw_doi.lower()

        xlsx_rows.append({
            'row': r,
            'id_db': id_db,
            'id_art': int(id_art),
            'raw_doi': raw_doi,
            'doi': clean_doi,
            'title': str(title or '').strip(),
            'clean_title': clean_text(str(title or ''))
        })

print(f"Total rows in xlsx: {len(xlsx_rows)}")

# 2. Read PDFs
files = os.listdir('artigos')
pdf_files = [f for f in files if f.endswith('.pdf')]
pdf_data = []

print(f"Reading {len(pdf_files)} PDFs...")
for f in pdf_files:
    path = os.path.join('artigos', f)
    m = re.match(r'^(\d+)\s*(.*)\.pdf$', f, re.IGNORECASE)
    pdf_id = int(m.group(1)) if m else None
    pdf_title = m.group(2).strip() if m else f
    
    # Extract text from first 2 pages
    text = ""
    try:
        reader = pypdf.PdfReader(path)
        for page_idx in range(min(2, len(reader.pages))):
            t = reader.pages[page_idx].extract_text()
            if t: text += "\n" + t
    except Exception as e:
        text = ""

    dois_found = extract_doi_from_text(text)
    clean_pdf_text = clean_text(text[:2000])

    pdf_data.append({
        'filename': f,
        'pdf_id': pdf_id,
        'pdf_title': pdf_title,
        'clean_pdf_title': clean_text(pdf_title),
        'text_sample': clean_pdf_text,
        'dois': dois_found
    })

# 3. Match PDFs to xlsx rows
# We will match each xlsx row to best PDF
results = []
for x in xlsx_rows:
    best_match = None
    match_reason = None
    highest_score = 0
    
    # 3.1 Check exact DOI match
    if x['doi'] and x['doi'].startswith('10.'):
        for p in pdf_data:
            for d in p['dois']:
                if x['doi'] in d or d in x['doi']:
                    best_match = p
                    match_reason = f"Exact DOI ({x['doi']})"
                    highest_score = 1.0
                    break
            if best_match: break

    # 3.2 If not matched by DOI, check exact PDF ID == ID_ARTIGO
    if not best_match:
        for p in pdf_data:
            if p['pdf_id'] == x['id_art']:
                # Verify if title or text has some relation
                t_ratio = SequenceMatcher(None, x['clean_title'], p['clean_pdf_title']).ratio()
                w_overlap = len(set(x['clean_title'].split()) & set(p['clean_pdf_title'].split()))
                # Check if words from xlsx title appear in PDF text sample
                words_in_text = sum(1 for w in x['clean_title'].split() if len(w) > 3 and w in p['text_sample'])
                if t_ratio > 0.35 or w_overlap >= 2 or words_in_text >= 3:
                    best_match = p
                    match_reason = f"Same ID ({x['id_art']}) & content match (ratio {t_ratio:.2f})"
                    highest_score = max(t_ratio, 0.8)
                    break

    # 3.3 Check title similarity with all PDFs
    if not best_match:
        best_candidate = None
        best_cand_score = 0
        for p in pdf_data:
            # Ratio with PDF filename title
            t_ratio = SequenceMatcher(None, x['clean_title'], p['clean_pdf_title']).ratio()
            # Substring match
            if x['clean_title'] and len(x['clean_title']) > 15:
                if x['clean_title'] in p['clean_pdf_title'] or p['clean_pdf_title'] in x['clean_title']:
                    t_ratio = max(t_ratio, 0.85)
            # Check overlap of significant words
            words_x = [w for w in x['clean_title'].split() if len(w) > 3]
            if words_x:
                overlap = sum(1 for w in words_x if w in p['clean_pdf_title']) / len(words_x)
                if overlap > 0.6:
                    t_ratio = max(t_ratio, 0.7 + 0.3 * overlap)
            
            # Also check if title words are prominent in PDF text
            if words_x:
                text_overlap = sum(1 for w in words_x if w in p['text_sample']) / len(words_x)
                if text_overlap > 0.7:
                    t_ratio = max(t_ratio, 0.75)

            if t_ratio > best_cand_score:
                best_cand_score = t_ratio
                best_candidate = p
        
        if best_candidate and best_cand_score >= 0.55:
            best_match = best_candidate
            match_reason = f"High title/text similarity ({best_cand_score:.2f}) with PDF ID {best_candidate['pdf_id']}"
            highest_score = best_cand_score

    results.append({
        'xlsx': x,
        'matched_pdf': best_match,
        'reason': match_reason,
        'score': highest_score
    })

missing_xlsx = [r for r in results if r['matched_pdf'] is None]
matched_xlsx = [r for r in results if r['matched_pdf'] is not None]

print("\n" + "="*80)
print(f"MATCHED: {len(matched_xlsx)} of {len(xlsx_rows)}")
print(f"MISSING: {len(missing_xlsx)} of {len(xlsx_rows)}")
print("="*80)

print("\n--- DETAILED MISSING ARTICLES FROM XLSX ---")
for r in missing_xlsx:
    x = r['xlsx']
    print(f"ID_ARTIGO {x['id_art']:3d} | ID_DB {str(x['id_db']):5s} | DOI: {x['raw_doi']} | Titulo: {x['title']}")

print("\n--- DIFFERENT ID OR SPECIAL MATCHES ---")
for r in matched_xlsx:
    x = r['xlsx']
    p = r['matched_pdf']
    if p['pdf_id'] != x['id_art'] or "High title" in (r['reason'] or ''):
        print(f"XLSX ID {x['id_art']:3d} matched to PDF ID {p['pdf_id']:3d}: '{p['filename']}' | Reason: {r['reason']}")
