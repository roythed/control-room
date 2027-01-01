<div dir="rtl">

# פיתוח

[English](DEVELOPMENT.md) · **עברית**

## מבנה

| מקום | מה בו |
|---|---|
| `site/` | האפליקציה. כל החבילות נבנות ממנה |
| `site/app.js` | המסכים, הלוגיקה וסבבי השאלות |
| `site/data.js`, `terms.js`, `ops.js`, `cli.js`, `kb.js`, `vulns.js`, `guides.js` | התוכן |
| `site/gen.js`, `play.js` | שאלות שנוצרות ותרגילים אינטראקטיביים |
| `site/local.js`, `update.js`, `guard.js`, `account.js` | הצפנה, עדכונים, הגבלת רשת ושרת לא חובה |
| `site/en/` | הגרסה באנגלית. נוצרת אוטומטית, לא עורכים אותה |
| `bank/` | מקור השאלות. `python3 build_bank.py` בונה את `site/bank.js` |
| `i18n/` | התרגום: `en.json` ממפה מעברית לאנגלית |
| `android/`, `desktop/` | המעטפת לאנדרואיד, ל-Windows ול-Mac |
| `tests/` | הבדיקות. מריצים אותן מהתיקייה הראשית |

## פעולות נפוצות

```bash
npm ci --prefix i18n
node i18n/list.js        # טקסט בלי תרגום. הרשימה צריכה להיות ריקה
node i18n/build.js       # בונה מחדש את site/en אחרי כל שינוי
python3 build_bank.py    # אחרי שינוי ב-bank/
pip install playwright   # הבדיקות משתמשות ב-Google Chrome המותקן
python3 tests/ci.py      # אותן בדיקות שרצות ב-GitHub
```

מוסיפים שאלה בשורה בקובץ שב-`bank/`. אם היא בודקת את אותה נקודה כמו שאלה קיימת, מוסיפים את המזהה שלה לאותה קבוצה ב-`SAME`, בקובץ `site/app.js`. כך שתיהן לא יופיעו באותו סבב.

## חבילות

`bash build_all.sh` בונה את כל החבילות. דרושים Node, Python עם Playwright, Chrome, Java, כלי הבנייה של אנדרואיד, `@electron/packager`, `@electron/fuses` ו-`rcodesign`. חלק מהסקריפטים משתמשים ב-`/tmp` לקובצי ביניים.

נדרשים שני מפתחות פרטיים, ששמורים מחוץ למאגר: `keys/update_priv.pem` חותם על עדכונים, ו-`android/key.jks` עם `android/key.pass` חותמים על ה-APK. בנייה עם מפתחות אחרים תעבוד כאפליקציה נפרדת, אבל עותקים מותקנים ידחו את העדכונים שלה.

</div>
