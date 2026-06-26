# Arbeitsjournal – Modul 183: Applikationssicherheit implementieren

**Lernende/r:** Andrin Heinis  
**Modul:** M183 – Applikationssicherheit implementieren  
**Zeitraum:** Januar – Juni 2026  

---

## 29.01.2026 – Einstieg ins Modul

Heute starteten wir offiziell mit Modul 183. Der Lehrer erklärte zuerst die Leistungsbeurteilungen:
- **LB1 (25%):** OWASP Auftrag & Live-Demo
- **LB2 (50%):** Penetration Testing Auftrag (Abgabe 05.06.2026)
- **LB3 (25%):** Persönliches Dossier/Lernjournal

Danach gab es eine Einführung in das Thema **Applikationssicherheit**. Wir haben uns einen Themenüberblick erarbeitet und erste Begriffe besprochen:
- **Schutzziele:** Vertraulichkeit, Integrität, Verfügbarkeit (CIA)
- **Massnahmen:** Wie man Anwendungen gegen Angriffe absichert

**Fazit:** Der Einstieg hat mir gezeigt, dass Sicherheit kein nachträgliches Feature ist, sondern von Anfang an mitgedacht werden muss. Die drei Schutzziele CIA klingen einfach, aber die praktische Umsetzung ist komplexer als die Theorie.

---

## 27.02.2026 – OWASP & LB1 Start (4 Lektionen)

Ein langer Block mit 4 Lektionen. Wir haben uns vertieft mit **OWASP** beschäftigt – der Open Web Application Security Project-Liste der häufigsten Schwachstellen in Webanwendungen.

Ich habe die **OWASP Top 10** studiert und begonnen, den LB1-Auftrag zu bearbeiten: Ich muss eine Schwachstelle dokumentieren und eine Live-Demo erstellen. Ich habe mich für **SQL Injection (A03:2021 – Injection)** entschieden, da es eine der bekanntesten und gefährlichsten Schwachstellen ist.

Erste Schritte:
- OWASP-Auftrag gelesen und verstanden
- Thema SQL Injection recherchiert
- Dokumentation strukturiert und begonnen

**Schwierigkeiten:** Die OWASP-Dokumentation ist sehr umfangreich und auf Englisch. Es brauchte Zeit, die relevanten Teile zu identifizieren und verständlich zusammenzufassen.

---

## 13.03.2026 – LB1: OWASP Auftrag weiterarbeiten

Heute gab es einen kurzen Check, ob das Lernjournal aktuell ist. Danach weiter am LB1-Auftrag – wir waren bereits bei Lektion 5 von 8.

Ich habe meine **SQL Injection Dokumentation** weiter ausgebaut:
- Unterschied zwischen **OWASP Risks** und **OWASP Proactive Controls** erarbeitet
- **CWE-Definitionen** recherchiert und in die Doku integriert
- Verwundbares PHP-Loginbeispiel geschrieben (String-Konkatenation direkt in SQL-Query)

**Schwierigkeiten:** Den Unterschied zwischen CWE (Common Weakness Enumeration) und CVE (Common Vulnerabilities and Exposures) zu verstehen hat etwas Zeit gebraucht. CWE beschreibt Schwächetypen allgemein, CVE sind konkrete bekannte Sicherheitslücken in spezifischen Produkten.

---

## 20.03.2026 – LB1: Abschluss (Abgabe 26.03.2026)

Der Abgabetermin rückt näher: **26.03.2026 um 23:59 Uhr**. Heute habe ich die letzten 2 von 8 Lektionen für den LB1-Auftrag genutzt.

Ich habe die Dokumentation finalisiert:
- Verwundbares PHP-Login (`login.php`) mit direkter String-Konkatenation demonstriert
- Sichere Version mit **Prepared Statements** implementiert und dokumentiert
- Demo-HTML-Seiten erstellt, um den Unterschied visuell zu zeigen

Der Kern der Schwachstelle:
- **Unsicher:** `"SELECT * FROM users WHERE username = '$username'"` – beliebiger SQL-Code einschleusbar
- **Sicher:** `$conn->prepare(...)` mit `bind_param()` – Eingaben werden nie als SQL interpretiert

**Fazit:** Die Übung hat mir SQL Injection wirklich greifbar gemacht. Den Code selbst schreiben und testen – inklusive dem Versuch, sich mit `' OR '1'='1` einzuloggen – war eindrücklich.

---

## 27.03.2026 – LB1 Präsentation & Einstieg LB2

Heute stand die **Live-Demo zu LB1** auf dem Programm: Ich habe meinen SQL Injection Exploit und die Gegenmassnahme der Klasse vorgestellt.

Danach wurde der **LB2-Auftrag** im Detail vorgestellt: **Penetration Testing** einer Webanwendung. Die Aufgabe ist komplexer als LB1:
- Eine vorgegebene Node.js/Express-Todo-Applikation analysieren
- Schwachstellen identifizieren und beheben
- Am Ende tauschen wir die Apps mit einer anderen Person aus und testen gegenseitig

Abgabetermin Phase 1: **05.06.2026, 11:00 Uhr**

**Fazit:** Die Präsentation lief gut. Der LB2-Auftrag wirkt auf den ersten Blick sehr umfangreich – eine ganze Applikation analysieren und absichern ist eine andere Dimension als eine einzelne Schwachstelle dokumentieren.

---

## 10.04.2026 – LB1 Rückmeldung & Sessionhandling

Heute erhielten wir die **Rückmeldung zur LB1**. Danach direkt weiter mit neuem Stoff: **Sessionhandling, Authentifizierung und Autorisierung**.

Inhalte:
- Theorie zu **Session-IDs**, **Session-Cookies** und **Session-Daten**
- Unterschied zwischen **Authentifizierung** (Wer bist du?) und **Autorisierung** (Was darfst du?)
- **Webserver-Setup mit Docker** für die praktischen Übungen

Ich habe begonnen, die LB2-Applikation aufzusetzen und erste Schwachstellen zu identifizieren. Bereits beim ersten Blick auf den Code sind mir klare Probleme aufgefallen:
- Klartext-Passwörter in der Datenbank
- SQL Queries ohne Prepared Statements
- Fehlende Session-Cookie-Sicherheitsflags

**Schwierigkeiten:** Docker war für mich noch nicht ganz vertraut. Das Aufsetzen der Umgebung mit `docker compose` hat beim ersten Mal etwas Troubleshooting gebraucht.

---

## 17.04.2026 – LB2: Schwachstellenanalyse

Heute weitergearbeitet an der LB2. Ich habe die Applikation systematisch auf Schwachstellen untersucht und eine Liste begonnen.

Bis jetzt identifizierte Schwachstellen:
- **SQL Injection** – direkte String-Konkatenation in Queries
- **Plaintext-Passwörter** – keine Hashing-Funktion
- **Login per GET-Request** – Credentials erscheinen in der URL und im Browser-Verlauf
- **Passwortfeld als Textfeld** – `type="text"` statt `type="password"`
- **Fehlende Cookie-Flags** – kein `httpOnly`, kein `sameSite`

**Schwierigkeiten:** Manche Schwachstellen sind offensichtlich, andere erst beim genauen Lesen des Codes erkennbar. Zum Beispiel war das fehlende `sameSite`-Flag nur durch gezieltes Suchen in der Session-Konfiguration zu finden.

---

## 08.05.2026 – LB2 Fortschritt & Verschlüsselung

Nach den Frühlingsferien weitergemacht. Der Lehrer fragte nach dem **aktuellen Stand von LB2 und LB3**. Danach neues Theoriekapitel: **Verschlüsselung**.

An der LB2 habe ich weitere Schwachstellen behoben:
- **XSS (Cross-Site Scripting)** – HTML-Escaping für alle User-Inputs implementiert
- **CSRF** – Tokens für alle Formulare eingebaut
- **IDOR (Insecure Direct Object Reference)** – Eigentumscheck bei Task-Operationen
- **Fehlende Admin-Zugriffskontrolle** – Rollenvalidierung für Admin-Routen ergänzt

**Fazit:** Das Beheben von Schwachstellen ist oft nicht schwer – aber man muss sie erst finden. Eine strukturierte Herangehensweise entlang der OWASP Top 10 hilft dabei sehr.

---

## 22.05.2026 – LB2: Logging und Monitoring

Heute neues Theoriekapitel: **Logging und Monitoring** (Thema 4). Danach weiter an der LB2.

Theorieinhalte:
- Warum Logging wichtig ist (OWASP A09: Security Logging and Monitoring Failures)
- Was geloggt werden sollte (Login-Versuche, Fehler, Zugriffsversuche)
- Wie man Logs sicher aufbewahrt

Für die LB2 habe ich passend dazu:
- **Login-Logging** implementiert (jeder Loginversuch mit Timestamp, IP und Erfolg/Misserfolg gespeichert)
- **Brute-Force-Schutz** eingebaut (Sperrung nach 5 Fehlversuchen)
- Eine **Login-History-Seite** für Benutzer erstellt

**Fazit:** Logging fühlt sich erst wie Overhead an, aber gerade der Brute-Force-Schutz hat gezeigt, wie eng Logging und Sicherheit zusammenhängen.

---

## 29.05.2026 – LB2: Letzte Anpassungen vor Abgabe

Eine Woche vor der Abgabe. Ich habe heute die letzten Schwachstellen behoben und die Applikation finalisiert.

Abgeschlossene Fixes:
- **Benutzer-Enumeration** – generische Fehlermeldungen beim Login
- **Passwort-Hash im HTML** – wurde aus dem Output entfernt
- **State Injection** – Whitelist-Validierung für Task-Zustände
- **Veraltetes jQuery** – Update von 3.4.0 auf 3.7.1 (enthielt XSS-Fixes)
- **Fehlende Security-Headers** – `X-Content-Type-Options`, `X-Frame-Options`, CSP ergänzt

Zusätzlich neue Features implementiert:
- **Benutzerregistrierung** mit Validierung
- **Passwort-Änderung**
- **Account-Löschung** (DSGVO-konform)

**Fazit:** Insgesamt habe ich 16 Sicherheitslücken behoben und 5 neue Features hinzugefügt. Es war viel Arbeit, aber die App ist jetzt deutlich sicherer.

---

## 05.06.2026 – LB2 Phase 2: App-Übergabe

Heute war der Abgabe- und Übergabetag für **Phase 1**. Jeder hat seine gesicherte App eingereicht und an den zugewiesenen Tester übergeben.

**Austausch:** Ich habe meine App an **Lorenzo** übergeben und seine App erhalten.

Damit beginnt **Phase 2**: Ich wechsle die Rolle – vom Entwickler zum Tester. Meine Aufgabe ist es jetzt, Lorenzos Applikation auf noch vorhandene Schwachstellen zu untersuchen, ein **Testprotokoll** zu erstellen und die gefundenen Schwachstellen zu korrigieren.

Erste Eindrücke von der fremden App:
- App läuft mit Docker, Setup hat funktioniert
- Erste Übersicht über den Code gemacht
- Erste auffällige Stellen notiert

---

## 12.06.2026 – LB2 Phase 2: Lorenzos App testen und korrigieren

Heute komplett in Phase 2. Ich habe Lorenzos App systematisch getestet, das **Testprotokoll** fertiggestellt und die gefundenen Schwachstellen direkt in seiner Applikation korrigiert.

Gefundene Findings (10 insgesamt):

**Critical (3):**
- Hardcodierte Datenbankzugangsdaten im Code
- Hardcodiertes Session-Secret
- Standard-Credentials im SQL-Dump (`admin1`/`user1`)

**High (4):**
- CSP mit `unsafe-inline` – schützt nicht wirklich vor XSS
- Wildcard-Injection in LIKE-Queries
- Stack Traces in den Server-Logs (gibt interne Strukturen preis)
- Unvollständige Security-Headers

**Medium (3):**
- Schwache Passwortanforderungen (nur 8 Zeichen Minimum)
- Kein Rate-Limiting beim Passwort-Ändern
- Rolle wird nur aus der Session gelesen (keine DB-Verifikation)

**Schwierigkeiten:** Die Grenze zwischen einem echten Security-Finding und einem Code-Quality-Problem zu ziehen war nicht immer einfach. Ich habe versucht, nur Dinge aufzunehmen, die tatsächlich einen Angriff ermöglichen oder erleichtern.

---

## 19.06.2026 – LB2 Phase 3: Eigene App

Phase 3: Normalerweise hätte ich jetzt meine eigene App von Lorenzo zurückbekommen – mit seinem Testprotokoll und seinen Korrekturen. Lorenzo war jedoch nicht anwesend und konnte mir meine App dementsprechend nicht zurückgeben.

Ich habe deshalb **meine eigene App** genommen und diese für die Abgabe verwendet. Die Dokumentation habe ich auf den aktuellen Stand gebracht.

---

## 26.06.2026 – LB2 Abgabe & LB3 Abgabe

Der letzte Unterrichtstag. Heute war Abgabe für:
- **LB2 (Phase 3):** Meine eigene Applikation inklusive Dokumentation
- **LB3:** Dieses Lernjournal

Da Lorenzo nicht anwesend war und mir meine App nicht zurückgeben konnte, habe ich meine eigene gesicherte App vom Anfang eingereicht. Die Dokumentation habe ich abgeschlossen und alles eingereicht.

**Fazit:** Das war das aufwändigste Modul des Semesters. Die drei Phasen von LB2 – selbst absichern, fremde App testen, eigene App abgeben – haben das Gelernte trotz der unerwarteten Situation mit Lorenzo wirklich vertieft. Man sieht Sicherheitslücken mit anderen Augen, wenn man selbst auf der Suche danach ist.

---

## Fazit zum Modul

Modul 183 hat mir gezeigt, dass Sicherheit kein Add-on ist, das man am Ende eines Projekts hinzufügt. Die Arbeit an der LB2-Applikation – 16 Schwachstellen beheben, 5 neue Features sicher implementieren – hat das sehr praktisch demonstriert.

Am meisten mitgenommen habe ich den **systematischen Ansatz**: Die OWASP Top 10 als Checkliste durchgehen, jeden User-Input als potenziell bösartig betrachten, und immer fragen: „Was passiert, wenn jemand hier etwas Unerwartetes eingibt?"

Der Rollenwechsel in Phase 2 – vom Entwickler zum Tester – war besonders wertvoll. Fremden Code auf Schwachstellen zu untersuchen schärft den Blick für die eigenen Fehler. Ich werde Code in Zukunft mit anderen Augen lesen.

---

*Letzte Aktualisierung: 26.06.2026*
