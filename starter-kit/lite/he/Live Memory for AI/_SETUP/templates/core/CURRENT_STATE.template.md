---
doc_id: current-state
locale: he
content_version: 1.1.0
paired_with: CURRENT_STATE.template.md
runtime_path: memory/CURRENT_STATE.md
---

# מצב הפרויקט הנוכחי

## מטרת הפרויקט

`{{ONE_SENTENCE_PURPOSE}}`

## מיקוד פעיל

- מזהה מיקוד: `{{FOCUS_ID}}`
- מיקוד או נקודת ביקורת: `{{CURRENT_FOCUS}}`
- סטטוס העבודה: `{{WORK_STATUS}}`
- מצב התנאי: `{{CLEAR_BLOCKED_OR_PENDING}}`
- עדכון מצב אחרון: `{{TIMESTAMP}}`

## בסיס מאומת

`{{VERIFIED_BASELINE_WITH_EVIDENCE_IDS}}`

## מידע מדווח או שטרם אומת

`{{REPORTED_UNVERIFIED_OR_NONE}}`

## מידע לא ידוע, מיושן או סותר

`{{UNKNOWNS_CONFLICTS_OR_NONE}}`

## אישורים ומגבלות פעילים

- אישורים: `{{ACTIVE_APPROVALS_OR_NONE}}`
- עצירות מחייבות: `{{HARD_STOPS_OR_NONE}}`
- מחוץ להיקף: `{{OUT_OF_SCOPE}}`

## רשימת מעקב תפעולית

יש לתעד פרטים תפעוליים קטנים שנוצרו במהלך העבודה ועלולים לגרום בהמשך לנסיגה, לעיכוב או להנחה שגויה. סוגים מותרים: `TEMPORARY_CHANGE`,‏ `RESTORE_REQUIRED`,‏ `EXPIRING_ACCESS`,‏ `SUPERSEDED_ARTIFACT`,‏ `OPEN_LOOP` ו־`BLOCKER`.

| מזהה פריט | סוג | מה השתנה | המשך טיפול נדרש | גורם מפעיל או תפוגה | אחראי | סטטוס | ראיה | אימות אחרון |
|---|---|---|---|---|---|---|---|---|
| `{{OPERATIONAL_ITEM_ID_OR_NONE}}` | `{{OPERATIONAL_ITEM_TYPE_OR_NONE}}` | `{{WHAT_CHANGED_OR_NONE}}` | `{{REQUIRED_FOLLOW_UP_OR_NONE}}` | `{{TRIGGER_OR_EXPIRY_OR_NONE}}` | `{{OPERATIONAL_OWNER_OR_NONE}}` | `{{OPERATIONAL_STATUS_OR_NONE}}` | `{{OPERATIONAL_EVIDENCE_OR_NONE}}` | `{{OPERATIONAL_LAST_VERIFIED_OR_NONE}}` |

יש להשתמש בשורה אחת לכל פריט. אם אין פריטים, יש להחליף את שורת מצייני המקום בשורת `None` מפורשת; אין למחוק את המקטע.

## הפעולה המורשית הבאה היחידה

- מזהה פעולה: `{{NEXT_ACTION_ID}}`
- פעולה: `{{ONE_NEXT_ACTION}}`
- אחראי: `{{ACTION_OWNER}}`
- היקף: `{{ACTION_SCOPE}}`
- ראיית השלמה נדרשת: `{{REQUIRED_EVIDENCE}}`

## מקורות ששימשו לקביעת המצב

`{{SOURCE_PATHS_AND_DATES}}`
