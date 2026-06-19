# Phase 2 – Security Findings (Tester-Bericht)

**Tester:** Andrin Heinis  
**Getestete App:** `lb2-applikation-main/todo-list-node` (Lorenzo-Gruppe)  
**Datum:** 2026-06-12  
**Scope:** Vollständiger Code-Review + manuelle Tests

---

## Zusammenfassung

| Schweregrad | Anzahl |
|-------------|--------|
| 🔴 Hoch     | 3      |
| 🟡 Mittel   | 3      |
| 🟢 Tief     | 3      |
| **Total**   | **9**  |

---

## 🔴 Hohe Schwachstellen

---

### FIND-01 – Session Fixation (keine Session-Regenerierung nach Login)

| Feld        | Wert |
|-------------|------|
| Datei       | `fw/auth.js`, Funktion `setSessionUser` |
| Schweregrad | Hoch |
| Kategorie   | Authentifizierung / Session |

**Beschreibung:**  
Beim Login wird die Session-ID **nicht erneuert**. `setSessionUser()` schreibt direkt in `req.session`, ohne vorher `req.session.regenerate()` aufzurufen. Das ermöglicht einen klassischen **Session Fixation**-Angriff: Ein Angreifer, der die Session-ID vor dem Login kennt (z. B. durch Netzwerk-Sniffing oder Cookie-Injection), kann nach dem Login dieselbe Session-ID verwenden und ist dann als das Opfer authentifiziert.

**Betroffener Code (`fw/auth.js`):**
```js
export async function setSessionUser(req, userId, username) {
    const roleNames = await loadUserRoles(userId)
    req.session.userId = userId        // ← Session-ID bleibt unverändert
    req.session.username = username
    req.session.roleNames = roleNames
    req.session.isAdmin = roleNames.includes(ADMIN_ROLE_TITLE)
    req.session.loggedin = true
}
```

**Fix:**
```js
export async function setSessionUser(req, userId, username) {
    const roleNames = await loadUserRoles(userId)
    await new Promise((resolve, reject) =>
        req.session.regenerate((err) => (err ? reject(err) : resolve()))
    )
    req.session.userId = userId
    // ...
}
```

---

### FIND-02 – Hartcodiertes DB-Passwort im Source-Code

| Feld        | Wert |
|-------------|------|
| Datei       | `config.js`, Zeile 4 |
| Schweregrad | Hoch |
| Kategorie   | Sensitive Data Exposure |

**Beschreibung:**  
Das Datenbankpasswort `"Some.Real.Secr3t"` ist als Fallback direkt im Quellcode hinterlegt. Wer Zugriff auf das Repository erhält (z. B. durch einen gestohlenen Git-Token, ein öffentliches Repo oder einen kompromittierten Build-Server), kennt sofort das DB-Passwort.

**Betroffener Code (`config.js`):**
```js
export default {
    host: process.env.DBSERVER || process.env.DB_HOST || "m183-lb2-db",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "Some.Real.Secr3t",  // ← Klartext im Code
    database: process.env.DB_NAME || "m183_lb2",
}
```

**Reproduktion:**  
Einfach `config.js` öffnen → Passwort ist sichtbar.

**Fix:** Kein Fallback-Wert → der Start schlägt fehl, wenn die Env-Variable fehlt, was absichtlich ist:
```js
password: process.env.DB_PASSWORD,
```

---

### FIND-03 – Schwaches / vorhersehbares SESSION_SECRET

| Feld        | Wert |
|-------------|------|
| Datei       | `app.js` Zeile 50, `docker/compose.node.yaml` Zeile 13 |
| Schweregrad | Hoch |
| Kategorie   | Authentifizierung / Kryptographie |

**Beschreibung:**  
Das Session-Secret fällt auf einen bekannten Standardwert zurück, wenn die Umgebungsvariable nicht gesetzt ist. Im Compose-File ist der Fallback ebenfalls ein fixer String. Mit einem bekannten Secret können Session-Cookies signiert und damit gefälscht werden, was einer vollständigen Authentifizierungs-Umgehung entspricht.

**Betroffener Code:**

`app.js`:
```js
secret: process.env.SESSION_SECRET || "dev-only-change-in-production",  // ← bekannter Fallback
```

`docker/compose.node.yaml`:
```yaml
- SESSION_SECRET=${SESSION_SECRET:-change-me-in-production}  // ← bekannter Fallback
```

**Reproduktion:**  
Wenn `SESSION_SECRET` auf dem Host nicht gesetzt ist, läuft die App mit dem fixen Secret `change-me-in-production`. Ein Angreifer kann damit mit `express-session` + bekanntem Secret beliebige Sessions fälschen.

**Fix:** Kein Fallback; App beim Start beenden wenn Secret fehlt:
```js
if (!process.env.SESSION_SECRET) {
    console.error("SESSION_SECRET not set. Exiting.")
    process.exit(1)
}
```

---

## 🟡 Mittlere Schwachstellen

---

### FIND-04 – Logout per GET – CSRF Logout-Angriff möglich

| Feld        | Wert |
|-------------|------|
| Datei       | `app.js`, Zeile 145–150 |
| Schweregrad | Mittel |
| Kategorie   | CSRF |

**Beschreibung:**  
Der Logout-Endpunkt ist als `GET /logout` implementiert und hat **keinen CSRF-Schutz**. Eine beliebige externe Website kann einen eingeloggten Benutzer zwangsweise ausloggen, indem sie z. B. ein Bild-Tag einbettet:

```html
<img src="http://localhost/logout" />
```

Der Browser folgt dieser URL automatisch, und der Benutzer wird ausgeloggt – ohne sein Wissen.

**Betroffener Code (`app.js`):**
```js
app.get("/logout", (req, res) => {   // ← GET ohne CSRF-Check
    req.session.destroy(() => {
        res.clearCookie("connect.sid")
        res.redirect("/login")
    })
})
```

**Fix:** Logout als POST mit CSRF-Token:
```js
app.post("/logout", requireCsrf, (req, res) => { ... })
```

---

### FIND-05 – Session-Cookie ohne `Secure`-Flag (HTTP-Übertragung möglich)

| Feld        | Wert |
|-------------|------|
| Datei       | `app.js` Zeile 55, `docker/compose.node.yaml` |
| Schweregrad | Mittel |
| Kategorie   | Session / Transport Security |

**Beschreibung:**  
Das `secure`-Flag des Session-Cookies ist nur aktiv, wenn `NODE_ENV === "production"`. Das Compose-File setzt `NODE_ENV=development`. Damit wird der Session-Cookie **ohne `Secure`-Flag** gesetzt – der Cookie wird auch über unverschlüsseltes HTTP gesendet. In einem Netzwerk mit einem Man-in-the-Middle (z. B. öffentliches WLAN) kann der Cookie abgefangen und die Session übernommen werden.

**Betroffener Code (`app.js`):**
```js
cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",  // ← false im Dev-Modus
    sameSite: "lax",
    maxAge: 8 * 60 * 60 * 1000,
},
```

**Compose (`docker/compose.node.yaml`):**
```yaml
- NODE_ENV=development  // ← secure: false ist die Folge
```

**Reproduktion:**  
1. DevTools → Application → Cookies → `connect.sid` inspizieren  
2. Das `Secure`-Flag ist **nicht** gesetzt  

**Fix:** `secure: true` immer setzen (oder HTTPS erzwingen):
```js
secure: true,
```

---

### FIND-06 – Keine serverseitige Längenvalidierung für Task-Titel

| Feld        | Wert |
|-------------|------|
| Datei       | `savetask.js` |
| Schweregrad | Mittel |
| Kategorie   | Input Validation / DoS |

**Beschreibung:**  
Beim Erstellen oder Bearbeiten von Tasks gibt es **keine maximale Länge** für den Titel. Ein Angreifer kann einen Task mit z. B. 10 MB Text per POST einreichen. Das kann zu übermässigem Speicherverbrauch, langsamen DB-Queries und potenziellen Abstürzen führen.

**Reproduktion:**
```bash
curl -s -b "connect.sid=<session>" \
  -d "title=$(python3 -c 'print("A"*10000000)')&state=open&_csrf=<token>" \
  http://localhost/savetask
```

**Betroffener Code (`savetask.js`):**
```js
const title = typeof req.body.title === "string" ? req.body.title.trim() : ""
// ← Keine Längenprüfung
```

**Fix:**
```js
if (!title || title.length > 500 || !isValidTaskState(state)) { return }
```

---

## 🟢 Tiefe Schwachstellen / Verbesserungen

---

### FIND-07 – CSRF-Token im Klartext im JavaScript-Code der Seite

| Feld        | Wert |
|-------------|------|
| Datei       | `user/backgroundsearch.js`, Zeile 35 |
| Schweregrad | Tief |
| Kategorie   | CSRF / Defense-in-Depth |

**Beschreibung:**  
Der CSRF-Token wird als JavaScript-Literal in die Seite eingebettet. Das ist technisch notwendig für den AJAX-Request, bedeutet aber: Wenn irgendwo auf der Seite XSS existiert, kann ein Angreifer den CSRF-Token mit `document.querySelector('...')` oder über das Inline-Script extrahieren und damit authentifizierte Requests stellen – obwohl der Session-Cookie `httpOnly` ist.

**Betroffener Code (`user/backgroundsearch.js`):**
```js
_csrf: ${JSON.stringify(csrfToken)}   // ← Token im Inline-Script
```

**Hinweis:** Bei momentan fehlender XSS ist das Risiko gering. Besser wäre es, den Token aus dem `<meta>`-Tag zu lesen (dieser ist bereits vorhanden in `header.js`):
```js
_csrf: $('meta[name="csrf-token"]').attr('content')
```

---

### FIND-08 – Suche via GET (`/search/v2/`) – Suchbegriffe in Logs und Browser-History

| Feld        | Wert |
|-------------|------|
| Datei       | `app.js` Zeile 178, `search/v2/index.js` |
| Schweregrad | Tief |
| Kategorie   | Information Disclosure |

**Beschreibung:**  
`GET /search/v2/?terms=<suchbegriff>` überträgt den Suchbegriff in der URL. Das bedeutet:
- Der Begriff erscheint in Server-Logs
- Der Begriff erscheint in der Browser-History und ggf. im Referrer-Header

Suchbegriffe können sensible Informationen enthalten (z. B. Passwörter, die versehentlich als Task-Titel gespeichert wurden).

**Reproduktion:**  
Als eingeloggter User: `http://localhost/search/v2/?terms=geheim`  

---

### FIND-09 – Content-Security-Policy erlaubt `unsafe-inline` für Styles

| Feld        | Wert |
|-------------|------|
| Datei       | `app.js`, Zeile 37 |
| Schweregrad | Tief |
| Kategorie   | Security-Header / CSS Injection |

**Beschreibung:**  
Die CSP erlaubt `'unsafe-inline'` für `styleSrc`. Das ermöglicht CSS-Injection-Angriffe: Wenn ein Angreifer eigenes CSS einschleusen kann (z. B. über einen Task-Titel, falls Escaping fehlt), könnte er mit CSS-Selektoren Daten aus der Seite exfiltrieren (z. B. CSRF-Token aus `<input type="hidden">`).

**Betroffener Code (`app.js`):**
```js
styleSrc: ["'self'", "'unsafe-inline'"],  // ← CSS-Injection möglich wenn XSS vorhanden
```

**Fix:** Styles in externe Dateien auslagern (bereits als `/style.css` vorhanden) und `'unsafe-inline'` entfernen.

---

## Positives Fazit (was gut gemacht wurde)

Folgende Schwachstellen aus dem originalen Code wurden **korrekt behoben**:

| Schwachstelle | Status |
|---------------|--------|
| SQL Injection (alle Endpoints) | ✅ Prepared Statements überall |
| XSS (Output Encoding) | ✅ `escapeHtml()` konsequent verwendet |
| Passwort im Klartext | ✅ bcrypt mit Cost 12 |
| IDOR (fremde Tasks lesen/schreiben) | ✅ `AND userID = ?` in allen Queries |
| CSRF-Schutz | ✅ Token in allen POST-Formularen |
| Session statt Cookie-Auth | ✅ `express-session` korrekt konfiguriert |
| Fehlende Admin-Prüfung | ✅ `requireAdmin`-Middleware |
| Rate-Limiting Login | ✅ 20 Versuche / 15 Min |
| Rate-Limiting Suche | ✅ 30 Requests / Min |
| Security-Header | ✅ Helmet mit CSP aktiv |
| Passwörter in Admin-Seite | ✅ Keine Passwort-Felder mehr |
| User Enumeration | ✅ Gleiche Fehlermeldung für alle Fälle |
| SSRF (manipulierbarer Provider) | ✅ Provider-Feld entfernt |
| Unsicheres Logout | ✅ `session.destroy()` + Cookie löschen |

---

## Reproduktions-Kurzübersicht

| ID      | Schwachstelle                     | Reproduzierbar via |
|---------|-----------------------------------|--------------------|
| FIND-01 | Session Fixation                  | Code-Review / Netzwerk-Analyse |
| FIND-02 | Hartcodiertes DB-Passwort         | `config.js` lesen |
| FIND-03 | Schwaches SESSION_SECRET          | `app.js` + Compose lesen |
| FIND-04 | CSRF Logout via GET               | Browser: `http://localhost/logout` von externer Seite |
| FIND-05 | Cookie ohne Secure-Flag           | DevTools → Application → Cookies |
| FIND-06 | Keine Längenvalidierung Titel     | Langer POST-Body an `/savetask` |
| FIND-07 | CSRF-Token im Inline-JS           | Seitenquelltext anschauen |
| FIND-08 | GET-Suche, Begriffe in Logs       | URL bei `/search/v2/` beobachten |
| FIND-09 | CSP mit `unsafe-inline` für CSS   | Response-Header prüfen |
