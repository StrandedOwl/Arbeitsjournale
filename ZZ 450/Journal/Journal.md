# Lernjournal M450 – Applikationen testen

**Name:** Andrin Heinis

## Kurzbeschreibung

In M450 lerne ich, aus einer Testbasis ein Testkonzept abzuleiten, Testfälle zu planen und umzusetzen, Ergebnisse zu dokumentieren und Schnittstellen sicher zu prüfen.

## Lernziele (Auszug)

- Testkonzept auf Basis von Anforderungen erstellen
- Testumfeld beschreiben (z. B. Browser, Versionen, Daten)
- Testarten und Testfälle definieren, inkl. automatisierter Unit-Tests (PyTest)
- Black-Box-Tests planen und durchführen
- APIs testen und Postman-Tests automatisieren
- Linter einsetzen und Code Reviews durchführen
- Test Driven Development verstehen und anwenden
- Testdaten vorbereiten und pflegen

## Ressourcen

- TBZ GitLab m450
- ICT Modul 450 „Applikationen testen“
- BZZ Modulwiki m450

## Tag 1 – 22.08.2025

Heute habe ich mit dem Modul 450 gestartet und den GitLab-Link eingerichtet. Zuerst habe ich die Einführung sowie die Grundlagen zum Thema Testing gelesen, insbesondere die Begriffe Testfall, Testorakel und Testdaten. Anschliessend habe ich die Übungen zu den Grundlagen, Aufgaben 1 bis 3, gelöst. Zum Abschluss habe ich einen einfachen `PriceCalculator` implementiert und dazu einen Konsolen-Tester erstellt, mit dem ich fünf verschiedene Testfälle manuell überprüft habe.

Dabei habe ich gelernt, dass Rabatte logisch getrennt betrachtet werden müssen, zum Beispiel Produkt-Rabatte und Addon-Rabatte. Zudem habe ich verstanden, warum bei Berechnungen mit Double-Werten ein Epsilon-Vergleich notwendig ist. Mir ist aufgefallen, dass klare und saubere Parameter bereits früh wichtig sind, da sie das spätere Testen deutlich vereinfachen. Auffällig war, dass zwar Addon-Rabatte korrekt umgesetzt wurden, jedoch noch keine Negativ-Checks für ungültige Preise vorhanden waren.

---

## Tag 2 – 29.08.2025

An diesem Tag wurden zuerst die Hausaufgaben kontrolliert und die Grundlagen abgeschlossen. Danach habe ich mich intensiv mit dem Thema Teststrategie beschäftigt und eine eigene Kurzstruktur erstellt, bestehend aus Ziel, Scope, Risiken, Testarten, Testdaten, Rollen, Tools und Definition of Done. Die dazugehörigen Übungen, Aufgaben 1 und 2, habe ich ebenfalls gelöst. Anschliessend habe ich ein Bank-Projekt mit Maven erstellt, bestehend aus den Klassen `Account`, `Bank`, `Counter`, `Currency` und `Main`.

Ich habe dabei gelernt, wie wichtig eine saubere Menueführung mit `Scanner` und Input-Validierung mittels Regex ist. Besonders hilfreich war die Trennung zwischen Fachlogik und Ein- und Ausgabe, da dies die Testbarkeit deutlich verbessert. Auffällig war, dass die verwendete Regex in der Methode `chooseAccount()` zu locker formuliert war und enger gefasst werden sollte. Zudem ist mir ein Schreibfehler bei `AccountExeption` aufgefallen, der konsequent zu `AccountException` korrigiert werden sollte.

---

## Tag 3 – 05.09.2025

Heute habe ich das Repository aktualisiert und mein Lernjournal ergänzt. Danach habe ich Aufgabe 3 der Teststrategie gelöst, bei der es um Abnahmekriterien und Metriken ging. Anschliessend habe ich das Bank-Projekt erweitert, indem ich Funktionen zum Einzahlen, Abheben und Anzeigen des Kontostands implementiert habe. Zudem habe ich eine Überweisungsfunktion inklusive einfacher Währungsumrechnung zwischen USD, EUR und CHF umgesetzt. Weitere Funktionen waren eine Kontenliste, das Wechseln zwischen Konten sowie das Löschen eines Kontos mit Bestätigung. Zusätzlich habe ich eine Wechselkurs-Abfrage mit OkHttp und Gson vorbereitet.

Dabei habe ich gelernt, dass verständliche Fehlermeldungen mit eigenen Exceptions die Benutzerfreundlichkeit deutlich verbessern. Zudem wurde mir klar, dass Umrechnungslogik nur an einer zentralen Stelle implementiert werden sollte. Ebenfalls habe ich gelernt, dass API-Keys niemals direkt im Code stehen dürfen, sondern über Umgebungsvariablen geladen werden müssen. Auffällig war, dass die aktuelle Währungsumrechnung nicht alle Paare abdeckt und später besser über eine Map oder direkt über eine API gelöst werden sollte. Ausserdem sollten Geldwerte langfristig mit `BigDecimal` umgesetzt werden.

---

## Tag 4 – 12.09.2025

An diesem Tag bin ich in das Thema Test Driven Development eingestiegen. Ich habe das Red–Green–Refactor-Prinzip kennengelernt und an mehreren Beispielen nachvollzogen. Danach habe ich PHPUnit mit Composer eingerichtet und das vorgegebene TDD-Projekt FancyApp lokal aufgesetzt. Anschliessend habe ich die bestehenden Tests ausgeführt, die erwartungsgemäss alle fehlgeschlagen sind, um den Ausgangszustand zu verstehen.

Ich habe gelernt, dass Tests Anforderungen beschreiben und nicht die konkrete Implementation. Durch das Schreiben von Tests vor dem Code wird man zu klaren Methodensignaturen gezwungen. Zudem wurde mir bewusst, dass ein Test immer nur eine einzelne Logik prüfen sollte. Auffällig war, dass das nachträgliche Ergänzen von Tests ohne TDD deutlich aufwendiger ist und gute Testnamen einen grossen Unterschied machen.

---

## Tag 5 – 19.09.2025

Heute habe ich die Methoden von `MyFancyClass` schrittweise implementiert, bis alle Tests erfolgreich durchgelaufen sind. Dabei habe ich gezielt Randfälle wie leere Strings, Grenzlängen und falsche Eingaben analysiert und getestet. Um die Testabdeckung zu erhöhen, habe ich weitere Unit-Tests hinzugefügt und die Tests sowohl lokal als auch automatisiert ausgeführt.

Ich habe gelernt, dass Grenzwerte oft wichtiger sind als Standardfälle und dass Tests helfen, unbeabsichtigte änderungen sofort zu erkennen. Kleine Iterationen haben sich als deutlich angenehmer erwiesen als grosse Umbauten. Auffällig war, dass einige Methoden durch die Tests sehr stark eingeschränkt sind, was Refactoring erschwert, jedoch gleichzeitig Sicherheit bietet.

---

## Tag 6 – 26.09.2025

An diesem Tag habe ich Mocking für eine externe Abhängigkeit umgesetzt, konkret für den `RandomProvider`. Dazu habe ich Mock-Tests erstellt, um das Verhalten der Fachlogik kontrolliert und reproduzierbar zu testen. Anschliessend habe ich mit Xdebug die Testabdeckung gemessen und eine Line Coverage von über 80 Prozent erreicht. Zusätzlich habe ich eine CI/CD-Pipeline in GitLab eingerichtet, welche PHPUnit automatisch ausführt.

Ich habe gelernt, dass Mocking die Fachlogik klar von externen Abhängigkeiten trennt. Die CI/CD-Pipeline stellt sicher, dass Tests immer gleich ausgeführt werden und Fehler früh erkannt werden. Auffällig war, dass ohne ein Coverage-Tool schwer ersichtlich ist, welche Code-Stellen noch ungetestet sind.

---

## Tag 7 – 03.10.2025

Heute habe ich das Testkonzept dokumentiert, inklusive Architektur, Testobjekt, Scope, Testumgebung und Testplanung. Anschliessend habe ich mehrere Merge Requests erstellt und darauf geachtet, dass diese logisch getrennt und sauber gemerged wurden. Zudem habe ich die Dokumentation erweitert, insbesondere zur Ausführung der Tests und zur Testabdeckung. Das Projekt wurde anschliessend finalisiert und für die Präsentation vorbereitet.

Ich habe gelernt, dass kleine und klar abgegrenzte Merge Requests deutlich besser nachvollziehbar sind. Zudem wurde mir bewusst, dass Dokumentation ein zentraler Bestandteil der Qualität ist. Auffällig war, dass TDD anfangs langsamer wirkt, langfristig jedoch Zeit spart und die Code-Qualität verbessert.

---

## Tag 8 – 28.11.2025

Heute habe ich mit dem LB2-Projekt Test-Driven-Development gestartet. Zuerst habe ich die Theorie zu TDD gelesen und mich erneut mit dem Red–Green–Refactor-Prinzip beschäftigt. Anschliessend habe ich die Projektstruktur analysiert und Anforderungen ausschliesslich aus den bestehenden Tests abgeleitet. Danach habe ich die FancyApp lokal eingerichtet.

Ich habe gelernt, dass Tests das erwartete Verhalten einer Applikation sehr klar definieren. Ohne bestehende Implementation geben Tests eine gute Orientierung vor. Auffällig war, dass es ungewöhnt ist, zunächst keinen Produktivcode zu schreiben.

---

## Tag 9 – 05.12.2025

Heute habe ich PHPUnit mit Composer eingerichtet und erste Testausführungen durchgeführt, bei denen alle Tests rot waren. Danach habe ich die Methoden von `MyFancyClass` schrittweise implementiert und die Tests nach jeder Änderung erneut ausgeführt, bis alle Tests erfolgreich waren.

Ich habe gelernt, dass kleine Schritte das Debugging deutlich vereinfachen. Aussagekräftige Assertions helfen dabei, die Logik eines Tests schnell zu verstehen. Auffällig war, dass Grenzfälle durch die Tests sehr streng vorgegeben sind.

---

## Tag 10 – 12.12.2025

An diesem Tag habe ich weitere Unit-Tests hinzugefügt, um die Testabdeckung zu erhöhen. Ich habe gezielt Rand- und Fehlerfälle getestet und anschliessend die Testabdeckung lokal mit Xdebug gemessen. Danach habe ich den Code refactored, ohne bestehende Tests zu brechen.

Ich habe gelernt, dass eine hohe Testabdeckung durch viele kleine und gezielte Tests entsteht. Refactoring ist mit vorhandenen Tests deutlich sicherer. Auffällig war, dass Coverage sehr schnell aufzeigt, welche Code-Stellen noch fehlen.

---

## Tag 11 – 19.12.2025

Heute habe ich Mocking für externe Abhängigkeiten umgesetzt und weitere Mock-Tests erstellt, um Schnittstellen isoliert zu testen. Danach habe ich die GitLab CI/CD-Pipeline eingerichtet und verifiziert, dass bei jedem Push automatisch alle Tests ausgeführt werden.

Ich habe gelernt, dass Mocking eine saubere Trennung zwischen Fachlogik und externen Komponenten ermöglicht. CI/CD verhindert fehlerhafte Merges und gibt Sicherheit. Auffällig war, dass Pipeline-Fehler sehr hilfreich sind, um Konfigurationsprobleme früh zu erkennen.

---

## Tag 12 – 09.01.2026

Heute habe ich das LB2-Projekt zum Thema Test-Driven Development finalisiert und für die Abgabe vorbereitet. Ich habe das gesamte Projekt nochmals überprüft und das Testkonzept vollständig dokumentiert, inklusive Architektur, Scope, Testumgebung und Testplanung. Anschliessend habe ich mehrere Merge Requests erstellt und darauf geachtet, dass jede Änderung klar getrennt und nachvollziehbar gemerged wurde.

Zusätzlich habe ich die Dokumentation ergänzt, insbesondere zur Ausführung der Tests sowie zur Testabdeckung. Die automatisierten Unit-Tests laufen sowohl lokal als auch in der GitLab-Pipeline erfolgreich durch und dienen als Nachweis für die korrekte Funktionalität. Abschliessend habe ich das Repository kontrolliert und sichergestellt, dass alle benötigten Dateien und Nachweise für die Abgabe vorhanden sind.

---

## Schlusswort

Das Modul M450 hat mir gezeigt, wie wichtig strukturiertes Testen für stabile und wartbare Applikationen ist. Besonders TDD, Mocking und die automatische Ausführung über CI/CD haben mir geholfen, Fehler früh zu erkennen und sicher zu refactoren. Diese Vorgehensweise werde ich in zukünftigen Projekten weiter einsetzen.

---

## Nachweise / Belege

**LB2 – Test Driven Development Projekt**

GitLab Repository:  
https://gitlab.com/StrandedOwl1/m450-lb2-tdd

Im Repository sind folgende Nachweise ersichtlich:

- Unit-Tests mit PHPUnit
- Mocking von Abhängigkeiten
- Test Coverage Messung
- CI/CD Pipeline (automatische Testausführung)
- Mehrere Merge Requests

### Merge Requests

Nachweis der mindestens drei Merge Requests im Projekt:

![Merge Request with passed Pipelines](/Journal/media/MRs.png)

### Test Coverage

Nachweis einer Testabdeckung von mindestens 80 Prozent:

![Proof of achieved test coverage (at least 80%)](/Journal/media/Lines.png)
