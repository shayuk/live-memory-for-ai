---
doc_id: evidence-index
locale: he
content_version: 1.0.0
paired_with: EVIDENCE_INDEX.template.md
runtime_path: evidence/INDEX.md
---

# אינדקס ראיות

כל מזהה ראיה מפנה לנתיב של רשומה אחת. ניתן להפנות לרשומה מתוך המצב הנוכחי רק כאשר הסטטוס שלה תומך בשימוש זה.

| מזהה ראיה | טענה | סטטוס | רמת אימות | מועד תצפית | עדכניות | שימוש במצב הנוכחי | נתיב הרשומה |
|---|---|---|---|---|---|---|---|
| `{{EVIDENCE_ID}}` | `{{CLAIM}}` | `{{STATUS}}` | `{{VERIFICATION_LEVEL}}` | `{{TIMESTAMP}}` | `{{FRESHNESS}}` | `{{USE}}` | `evidence/records/{{EVIDENCE_ID}}.md` |

ערכי מחזור חיים מותרים כוללים `REPORTED`,‏ `PENDING_VERIFICATION`,‏ `VERIFIED`,‏ `FAILED`,‏ `BLOCKED`,‏ `REJECTED`,‏ `INCONCLUSIVE` ו־`SUPERSEDED`.
