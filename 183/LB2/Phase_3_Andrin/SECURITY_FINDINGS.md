# Security Findings – Phase_3_Andrin korrigiert

**Datum:** 2026-06-19  
**Prüfer:** Claude Code (claude-sonnet-4-6)  
**Scope:** Vollständige Codeüberprüfung aller Dateien

---

## Zusammenfassung

| Schweregrad | Anzahl |
|-------------|--------|
| KRITISCH    | 3      |
| HOCH        | 4      |
| MITTEL      | 3      |
| **Total**   | **10** |

---

## KRITISCHE Schwachstellen

### 1. Hardcodierte Datenbank-Zugangsdaten
- **Datei:** `todo-list-node/config.js` (Zeilen 2–5)
- **Code:**
  ```javascript
  module.exports = {
      host: 'm183-lb2-db',
      user: 'root',
      password: 'Some.Real.Secr3t',
      database: 'm183_lb2'
  };
  ```
- **Problem:** Datenbankpasswort und Root-User sind direkt im Quellcode gespeichert und landen damit im Repository.
- **Risiko:** Jeder mit Lesezugriff auf das Repository kann die Datenbank mit Root-Rechten übernehmen.
- **OWASP:** A02:2021 – Cryptographic Failures
- **Fix:** Zugangsdaten in Umgebungsvariablen auslagern (`.env`-Datei, nie ins Git committen).

---

### 2. Hardcodierter Session-Secret als Fallback
- **Datei:** `todo-list-node/app.js` (Zeilen 23–28)
- **Code:**
  ```javascript
  app.use(session({
      secret: process.env.SESSION_SECRET || 'M183_lb2_s3ssion_s3cr3t_2024!',
      ...
  }));
  ```
- **Problem:** Wenn `SESSION_SECRET` nicht gesetzt ist, wird ein bekannter Fallback-Wert aus dem Quellcode verwendet.
- **Risiko:** Angreifer können Session-Tokens fälschen und sich als beliebige Benutzer ausgeben.
- **OWASP:** A02:2021 – Cryptographic Failures
- **Fix:** Den Fallback entfernen; Anwendung soll beim Start ohne gesetztes `SESSION_SECRET` abbrechen.

---

### 3. Standard-Benutzer-Credentials im SQL-Dump
- **Datei:** `docker/db/m183_lb2.sql` (Zeilen 143–144)
- **Code:**
  ```sql
  insert into users (ID, username, password) values (1, 'admin1', '$2b$12$...');
  insert into users (ID, username, password) values (2, 'user1', '$2b$12$...');
  ```
- **Problem:** Bekannte Demo-Accounts werden automatisch angelegt und sind im Repository sichtbar.
- **Risiko:** Die Passwörter können mit dem bekannten Kontext (Demo-Accounts) per Dictionary-Angriff geknackt werden.
- **OWASP:** A07:2021 – Identification and Authentication Failures
- **Fix:** Keine festen Credentials in Init-Skripten. Passwörter per Umgebungsvariable einlesen oder einen separaten Onboarding-Prozess nutzen.

---

## HOHE Schwachstellen

### 4. CSP erlaubt `unsafe-inline`
- **Datei:** `todo-list-node/app.js` (Zeilen 37–39)
- **Code:**
  ```javascript
  res.setHeader('Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com; style-src 'self';"
  );
  ```
- **Problem:** `'unsafe-inline'` hebt den XSS-Schutz durch CSP vollständig auf.
- **Risiko:** Jede XSS-Schwachstelle kann beliebige Skripte ausführen, ohne von der CSP blockiert zu werden.
- **OWASP:** A03:2021 – Injection
- **Fix:** `'unsafe-inline'` entfernen, stattdessen Nonces oder Hashes verwenden.

---

### 5. Wildcard-Injection im LIKE-Query (SQL)
- **Datei:** `todo-list-node/search/v2/index.js` (Zeilen 12–15)
- **Code:**
  ```javascript
  const stmt = await db.executeStatement(
      'SELECT ID, title, state FROM tasks WHERE userID = ? AND title LIKE ?',
      [userid, '%' + terms + '%']
  );
  ```
- **Problem:** Der Benutzer kann SQL-Wildcards (`%`, `_`) unkontrolliert einsetzen.
- **Risiko:** Unerwartetes Verhalten, z.B. alle eigenen Tasks mit `%` abrufen.
- **OWASP:** A03:2021 – Injection
- **Fix:** Wildcards im Suchbegriff escapen: `terms.replace(/[%_\\]/g, '\\$&')`.

---

### 6. Stack-Traces und Fehlermeldungen in Logs
- **Datei:** `todo-list-node/login.js` (Zeile 70)
- **Code:**
  ```javascript
  console.error('Login error:', err.message);
  ```
- **Problem:** Fehlermeldungen werden ungefiltert geloggt.
- **Risiko:** Bei Log-Zugriff können interne Systeminformationen preisgegeben werden.
- **OWASP:** A09:2021 – Security Logging and Monitoring Failures
- **Fix:** Nur generische Fehlermeldungen loggen; Details nur im Debug-Modus ausgeben.

---

### 7. Unvollständige HTTP-Security-Header
- **Datei:** `todo-list-node/app.js`
- **Problem:** Folgende sicherheitsrelevante HTTP-Header fehlen:
  - `Strict-Transport-Security` (HSTS)
  - `Referrer-Policy`
  - `Permissions-Policy`
- **Risiko:** Ohne HSTS kann die Verbindung auf HTTP herabgesetzt werden; fehlende Header ermöglichen verschiedene Angriffe.
- **OWASP:** A05:2021 – Security Misconfiguration
- **Fix:** Alle empfohlenen Security-Header setzen, z.B. mit dem `helmet`-Paket für Express.

---

## MITTLERE Schwachstellen

### 8. Schwache Passwortanforderungen (nur 8 Zeichen)
- **Datei:** `todo-list-node/register.js` (Zeilen 20–21)
- **Code:**
  ```javascript
  } else if (password.length < 8) {
      error = 'Passwort muss mindestens 8 Zeichen lang sein.';
  ```
- **Problem:** Keine Komplexitätsanforderungen; einfache Passwörter wie `12345678` sind erlaubt.
- **OWASP:** A07:2021 – Identification and Authentication Failures
- **Fix:** Mindestlänge auf 12 Zeichen erhöhen; Gross-/Kleinbuchstaben, Zahlen und Sonderzeichen vorschreiben.

---

### 9. Kein Rate-Limiting auf der Passwort-ändern-Seite
- **Datei:** `todo-list-node/changepassword.js` (Zeilen 20–23)
- **Problem:** Keine Begrenzung der Versuche beim Ändern des Passworts.
- **Risiko:** Unbegrenzte Brute-Force-Versuche gegen das aktuelle Passwort möglich.
- **OWASP:** A07:2021 – Identification and Authentication Failures
- **Fix:** Gleiches Rate-Limiting wie beim Login implementieren.

---

### 10. Rolle wird nur aus Session gelesen (kein DB-Check)
- **Datei:** `todo-list-node/app.js` (Zeilen 55–59)
- **Code:**
  ```javascript
  if (!isAdmin(req)) return res.redirect('/');
  // isAdmin prüft nur: req.session.role === 'Admin'
  ```
- **Problem:** Die Rolle wird einmalig beim Login in die Session geschrieben und nie erneut aus der Datenbank validiert.
- **Risiko:** Wenn Session-Daten manipuliert werden können, ist Privilege Escalation möglich.
- **OWASP:** A01:2021 – Broken Access Control
- **Fix:** Rolle bei sicherheitsrelevanten Aktionen aus der Datenbank neu laden.

---

## Vollständige Übersicht

| # | Schwachstelle | Schweregrad | Datei | OWASP |
|---|---------------|-------------|-------|-------|
| 1 | Hardcodierte DB-Credentials | KRITISCH | config.js | A02:2021 |
| 2 | Hardcodierter Session-Secret | KRITISCH | app.js | A02:2021 |
| 3 | Standard-Credentials im SQL-Dump | KRITISCH | m183_lb2.sql | A07:2021 |
| 4 | CSP mit `unsafe-inline` | HOCH | app.js | A03:2021 |
| 5 | Wildcard-Injection im LIKE | HOCH | search/v2/index.js | A03:2021 |
| 6 | Stack-Traces in Logs | HOCH | login.js | A09:2021 |
| 7 | Unvollständige Security-Header | HOCH | app.js | A05:2021 |
| 8 | Schwache Passwortanforderungen | MITTEL | register.js | A07:2021 |
| 9 | Kein Rate-Limit bei Passwort-Änderung | MITTEL | changepassword.js | A07:2021 |
| 10 | Rolle nur aus Session gelesen | MITTEL | app.js | A01:2021 |
