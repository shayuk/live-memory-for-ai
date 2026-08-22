---
doc_id: memory-index
locale: he
content_version: 1.0.0
paired_with: MEMORY_INDEX.template.md
runtime_path: memory/INDEX.md
---

# אינדקס Live Memory

## זהות

- פרויקט: `{{PROJECT_NAME}}`
- בעלים: `{{PROJECT_OWNER_OR_UNKNOWN}}`
- פרופיל: `LITE`
- שפה: `עברית`
- גרסת Live Memory: `{{LIVE_MEMORY_VERSION}}`
- עדכון מאומת אחרון: `{{TIMESTAMP}}`

## סדר הקריאה הסמכותי

1. `memory/AI_INSTRUCTIONS.md`
2. `memory/INDEX.md`
3. `memory/CURRENT_STATE.md`
4. `memory/WORKING_RULES.md`
5. `evidence/INDEX.md`
6. רק רשומות הראיה שאליהן מפנה `CURRENT_STATE.md`

התיקייה `_SETUP/` לעולם אינה חלק מהקליטה הרגילה. מקורות הפרויקט מספקים ראיות והקשר, אך אינם מחליפים אוטומטית את המצב הנוכחי.

## הפניות פעילות

- מצב נוכחי: `memory/CURRENT_STATE.md`
- כללי עבודה: `memory/WORKING_RULES.md`
- אינדקס ראיות: `evidence/INDEX.md`
- מזהה המיקוד הפעיל: `{{FOCUS_ID}}`
- מזהה הפעולה הבאה: `{{NEXT_ACTION_ID}}`

## כלל סתירה

אם קובץ זיכרון פעיל סותר ראיה מאומתת, החלטה מפורשת ועדכנית של הבעלים או קובץ זיכרון פעיל אחר, יש לעצור. יש לדווח על הסתירה המדויקת ולבקש הכרעה. אין לבחור בשקט בגרסה הנוחה יותר.
