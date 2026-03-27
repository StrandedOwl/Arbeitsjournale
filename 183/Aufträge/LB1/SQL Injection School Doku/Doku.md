# OWASP Projektarbeit – SQL Injection

## 1. Überblick

### Was ist OWASP?

OWASP (Open Web Application Security Project) ist eine internationale Organisation, die sich mit der Sicherheit von Webanwendungen beschäftigt. Sie stellt kostenloses Wissen, Tools und Richtlinien zur Verfügung, um Entwickler dabei zu unterstützen, sichere Anwendungen zu erstellen.

### Was sind die OWASP Top 10?

Die OWASP Top 10 sind eine Liste der zehn häufigsten und kritischsten Sicherheitsrisiken in Webanwendungen. Diese Liste wird regelmässig aktualisiert und zeigt die wichtigsten Schwachstellen, auf die Entwickler achten sollten.

### Warum sind Web-Sicherheitslücken gefährlich?

Web-Sicherheitslücken sind gefährlich, weil Angreifer diese ausnutzen können, um Zugriff auf sensible Daten zu erhalten oder Systeme zu manipulieren. Dies kann zu Datenverlust, finanziellen Schäden oder unbefugtem Zugriff auf Benutzerkonten führen.

---

## 2. CWE und Zusammenhang mit OWASP

### Was ist CWE (Common Weakness Enumeration)?

CWE (Common Weakness Enumeration) ist eine Liste von bekannten Schwachstellen in Software. Sie beschreibt typische Fehler, die Entwickler beim Programmieren machen können, zum Beispiel unsichere Eingaben oder fehlende Validierungen. Jede Schwachstelle hat eine eigene ID und eine genaue Beschreibung.

---

### Unterschied zwischen CWE und OWASP

Der Unterschied zwischen CWE und OWASP ist:

- CWE beschreibt konkrete technische Schwachstellen in Code (z.B. SQL Injection als Schwachstelle).
- OWASP zeigt die wichtigsten Sicherheitsrisiken und fasst mehrere Schwachstellen zusammen.

Kurz gesagt:

- CWE = einzelne Schwachstellen
- OWASP = Gruppen von Risiken

---

### Wie hängen sie zusammen?

OWASP Top 10 basiert auf verschiedenen CWE-Schwachstellen. Das bedeutet, dass ein OWASP-Risiko oft aus mehreren konkreten Schwachstellen (CWE) besteht.

Beispiel:
Das OWASP-Risiko "Injection" beinhaltet mehrere CWE-Schwachstellen, wie zum Beispiel SQL Injection.

CWE hilft also dabei, die genauen technischen Ursachen zu verstehen, während OWASP einen Überblick über die wichtigsten Risiken gibt.

---

## 3. OWASP Top 10 vs Proactive Controls

### Was sind OWASP Top 10 Risks?

Die OWASP Top 10 Risks sind eine Liste der häufigsten und wichtigsten Sicherheitsrisiken in Webanwendungen. Sie zeigen, welche Schwachstellen aktuell am gefährlichsten sind und worauf Entwickler besonders achten sollten.

---

### Was sind OWASP Proactive Controls?

Die OWASP Proactive Controls sind konkrete Sicherheitsmassnahmen, die Entwickler direkt beim Programmieren anwenden können. Sie helfen dabei, Schwachstellen von Anfang an zu vermeiden und Anwendungen sicher zu gestalten.

---

### Unterschied einfach erklärt

Der Unterschied ist:

- OWASP Top 10 zeigt die Probleme (Risiken und Schwachstellen)
- OWASP Proactive Controls zeigen die Lösungen (wie man diese Probleme verhindert)

Kurz gesagt:

- Top 10 = was ist gefährlich?
- Proactive Controls = wie verhindere ich es?

---

## 4. Beschreibung des Themas (SQL Injection)

### Was ist SQL Injection?

SQL Injection ist eine Sicherheitslücke, bei der ein Angreifer schädlichen SQL-Code in Eingabefelder einer Webseite einschleusen kann. Dadurch kann er Datenbankabfragen manipulieren und unberechtigt auf Daten zugreifen.

---

### Wie funktioniert der Angriff?

Viele Webanwendungen übernehmen Benutzereingaben direkt in eine SQL-Abfrage, ohne diese zu überprüfen. Wenn ein Angreifer spezielle Zeichen oder SQL-Befehle eingibt, kann er die Abfrage verändern.

Das führt dazu, dass die Datenbank etwas anderes ausführt als eigentlich vorgesehen.

---

### Einfaches Beispiel (Login umgehen)

Ein unsicherer Login könnte so funktionieren:
Die Webseite prüft Benutzername und Passwort mit einer SQL-Abfrage.

Beispiel:

```sql
SELECT * FROM users WHERE username = 'admin' AND password = '1234';
```

Ein Angreifer kann nun folgendes als Passwort eingeben:

```
' OR '1'='1
```

Die Abfrage wird dann zu:

```sql
SELECT * FROM users WHERE username = 'admin' AND password = '' OR '1'='1';
```

Da `'1'='1'` immer wahr ist, wird die Bedingung erfüllt und der Angreifer wird eingeloggt, ohne das richtige Passwort zu kennen.

---

## 5. Bedrohung und Folgen

### Was kann passieren?

Wenn eine Anwendung anfällig für SQL Injection ist, kann ein Angreifer die Datenbank manipulieren und auf Daten zugreifen, die eigentlich geschützt sein sollten.

---

### Beispiele für mögliche Folgen

- Datenklau: Angreifer können sensible Daten wie Benutzernamen, Passwörter oder persönliche Informationen auslesen.
- Login umgehen: Ein Angreifer kann sich ohne gültige Zugangsdaten einloggen.
- Zugriff auf Datenbank: Der Angreifer kann alle gespeicherten Daten einsehen.
- Daten löschen oder verändern: Inhalte können gelöscht, verändert oder komplett zerstört werden.

---

## 6. Unsichere Implementierung (Schwachstelle)

### Beispiel Code (unsicher)

```php
$username = $_POST['username'];
$password = $_POST['password'];

$conn = new mysqli("localhost", "root", "", "test");

$sql = "SELECT * FROM users WHERE username = '$username' AND password = '$password'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    echo "Login erfolgreich";
} else {
    echo "Login fehlgeschlagen";
}
```

### Erklärung

Dieser Code ist unsicher, weil die Benutzereingaben direkt in die SQL-Abfrage eingefügt werden, ohne sie zu überprüfen oder zu filtern.

Die Schwachstelle besteht darin, dass ein Angreifer eigenen SQL-Code eingeben kann, der dann von der Datenbank ausgeführt wird.

Ein Angreifer könnte zum Beispiel folgendes als Passwort eingeben:

```
' OR '1'='1
```

Dadurch wird die Abfrage so verändert, dass sie immer wahr ist. Das führt dazu, dass der Login erfolgreich ist, auch ohne korrektes Passwort.

---

## 7. Sichere Implementierung (Lösung)

### Beispiel Code (sicher)

```php
$username = $_POST['username'];
$password = $_POST['password'];

$conn = new mysqli("localhost", "root", "", "test");

$stmt = $conn->prepare("SELECT * FROM users WHERE username = ? AND password = ?");
$stmt->bind_param("ss", $username, $password);
$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo "Login erfolgreich";
} else {
    echo "Login fehlgeschlagen";
}
```

### Erklärung

In diesem Code wurde die SQL-Abfrage mit sogenannten Prepared Statements umgesetzt.

Dabei werden Platzhalter (?) verwendet, an die die Benutzereingaben gebunden werden. Dadurch werden die Eingaben nicht mehr direkt als Teil der SQL-Abfrage interpretiert, sondern als Daten behandelt.

Das verhindert, dass ein Angreifer eigenen SQL-Code einschleusen kann.

Die verwendete Technik nennt sich Prepared Statements und ist eine der wichtigsten Massnahmen gegen SQL Injection.

---

## 8. Demo / Beispiel

Die Demo befindet sich im Ordner "demo".

[Unsicherer Code](./demo/unsicher/login.php)
[Sicherer Code](./demo/sicher/login.php)

Prepared Statements sind eine Standardmethode zur Vermeidung von SQL Injection und sollten immer verwendet werden.

---

## 9. Erkenntnisse

### Was habe ich gelernt?

Ich habe gelernt, wie SQL Injection funktioniert und wie gefährlich es ist, Benutzereingaben ungeprüft in Datenbankabfragen zu verwenden. Zudem habe ich verstanden, wie man solche Schwachstellen mit sicheren Methoden wie Prepared Statements verhindern kann.

### Warum ist Sicherheit wichtig?

Sicherheit ist wichtig, um Daten und Systeme vor unbefugtem Zugriff zu schützen. Ohne ausreichende Sicherheitsmassnahmen können Angreifer sensible Informationen stehlen oder Systeme manipulieren, was zu grossen Schäden führen kann.

### Was sollte man vermeiden?

- Benutzereingaben direkt in SQL-Abfragen einfügen
- Keine Validierung oder Prüfung von Eingaben durchführen
- Unsicheren Code ohne Schutzmassnahmen verwenden

Stattdessen sollte man immer sichere Methoden wie Prepared Statements verwenden und auf eine saubere Eingabeprüfung achten.

---

## 10. Quellen

- https://owasp.org/www-project-top-ten/
- https://owasp.org/www-community/attacks/SQL_Injection
- https://cwe.mitre.org/
- https://www.php.net/manual/en/mysqli.quickstart.prepared-statements.php
