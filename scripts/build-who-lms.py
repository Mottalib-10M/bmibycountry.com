#!/usr/bin/env python3
"""Rebuilds src/data/who-bmi-for-age-2007.json from the WHO 2007 growth reference tables (BMI-for-age, 5-19 years).

Download the two files from https://www.who.int/tools/growth-reference-data-for-5to19-years/indicators/bmi-for-age
(« BMI-for-age, boys/girls, z-scores, expanded tables », xlsx) into a folder outside the site, then:
    python3 -I scripts/build-who-lms.py <folder>/bmi-boys-z-who-2007-exp.xlsx <folder>/bmi-girls-z-who-2007-exp.xlsx
Keeps only the month and the L, M, S parameters (61 to 228 months); the SD columns are recomputed by the engine and
compared with the WHO values in tests/engine.test.ts. The raw xlsx files stay out of git.
"""
import json, sys, os
import openpyxl
out = {'source': 'WHO Growth Reference 2007, BMI-for-age 5-19 years, expanded z-score tables (xlsx)',
       'url': 'https://www.who.int/tools/growth-reference-data-for-5to19-years/indicators/bmi-for-age',
       'retrieved_at': '2026-10-31', 'columns': ['month', 'L', 'M', 'S', 'SD2neg', 'SD1', 'SD2'], 'boys': [], 'girls': []}
for key, path in zip(('boys', 'girls'), sys.argv[1:3]):
    rows = list(openpyxl.load_workbook(path, read_only=True).active.iter_rows(values_only=True))
    head = rows[0]
    ix = {h: i for i, h in enumerate(head)}
    for r in rows[1:]:
        out[key].append([int(r[ix['Month']]), r[ix['L']], r[ix['M']], r[ix['S']], r[ix['SD2neg']], r[ix['SD1']], r[ix['SD2']]])
dest = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'data', 'who-bmi-for-age-2007.json')
json.dump(out, open(dest, 'w'), separators=(',', ':'))
print(dest, len(out['boys']), len(out['girls']))
