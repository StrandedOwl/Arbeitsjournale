# Arbeitsjournal – Modul 323: Funktionales Programmieren

**Lernende/r:** Andrin Heinis  
**Modul:** M323 – Funktionales Programmieren  
**Zeitraum:** Februar – Juni 2026  

---

## 20.02.2026 – Einstieg ins Modul

Heute haben wir das Modul 323 offiziell gestartet. Zuerst wurden uns die Leistungsbeurteilungen erklärt:
- **LB1 (25%):** Prüfung Rekursion (Theorie & Praxis)
- **LB2 (50%):** Prüfung Funktionales Sortieren (Theorie & Praxis)
- **LB3 (25%):** Persönliches Dossier / Lernjournal

Dann ging es direkt los mit dem Thema **Rekursion**. Ich habe die Einleitung durchgearbeitet, mir ein Einführungsvideo angeschaut und den Wikipedia-Artikel gelesen. Die grafische Darstellung hat mir geholfen, ein erstes Gefühl dafür zu bekommen, was Rekursion überhaupt ist.

Ich musste mir die erste Aufgabe anschauen, ohne gleich zu programmieren – das war ungewohnt, hat aber geholfen, den Ablauf wirklich zu durchdenken. Danach habe ich erste bekannte rekursive Algorithmen nachgebaut, mit Hilfe aus dem Internet.

**Fazit:** Rekursion ist am Anfang schwer greifbar. Der Gedanke, dass eine Funktion sich selbst aufruft, klingt einfach, aber zu verstehen *warum* und *wann* das terminiert, war nicht sofort klar.

---

## 06.03.2026 – Rekursion vertiefen (4 Lektionen)

Ein längerer Block heute mit 4 Lektionen. Ich habe weitere rekursive Algorithmen implementiert und dabei mindestens 3 der folgenden Aufgaben umgesetzt:

- Palindrom prüfen
- String umdrehen
- Grössten gemeinsamen Teiler berechnen
- Quicksort
- Türme von Hanoi
- Fibonacci-Zahlen
- Ägyptische Multiplikation

Zusätzlich haben wir begonnen, Rekursionen **selbst zu entwickeln**: Zuerst das Beispiel mit der Fakultät, dann die Herleitung, wie man eine iterative Lösung in eine rekursive umwandelt.

**Schwierigkeiten:** Die Türme von Hanoi haben mich eine Weile beschäftigt. Die Logik dahinter zu verstehen war anspruchsvoller als bei den anderen Algorithmen — ich musste den Ablauf mehrfach auf Papier durchgehen, bevor ich ihn programmieren konnte.

![Screenshot: Türme von Hanoi – Output im Terminal](Arbeitsjournal-imgs/rekursion_hanoi_output.png)

---

## 13.03.2026 – Rekursion selbst entwickeln

Die Ankündigung der LB1 am 27.03. war heute ein Weckruf. Wir haben weiter an der Aufgabe gearbeitet, einfache Schleifen in Rekursionen umzuwandeln. Ich habe mindestens 2 Ideen aus der Aufgabenliste umgesetzt.

Das Beispiel mit der Fakultät war inzwischen klar, aber das eigenständige Herleiten neuer Rekursionen brauchte noch Übung.

---

## 20.03.2026 – Rekursion selbst entwickeln (Fortsetzung)

Nochmals Fokus auf das selbstständige Entwickeln von Rekursionen. Das Beispiel mit der Fakultät sitzt nun gut. Ich habe die Aufgaben zur Schleifenumwandlung weiter vertieft und mindestens 2 Lösungen erarbeitet.

**Notiz:** Es war hilfreich, dass eigene Projekte als Referenz erlaubt waren — so konnte ich auf frühere Lösungen zurückgreifen.

---

## 27.03.2026 – LB1: Rekursion (Prüfung)

Heute fand die **Leistungsbeurteilung 1** statt. Die Prüfung deckte sowohl Theorie als auch Praxis zur Rekursion ab.

Ich habe die vorherigen Wochen für die Vorbereitung genutzt: Algorithmen verstehen, selbst herleiten und nachbauen. Trotzdem war es unter Prüfungsdruck nicht immer einfach, den Kopf klar zu halten. Besonders die theoretischen Fragen zum Ablauf und zur Effizienz von Rekursionen waren nicht trivial.

**Fazit:** Insgesamt fühlte ich mich vorbereitet, auch wenn einzelne Aufgaben mehr Zeit gebraucht haben als erwartet.

---

## 10.04.2026 – LB1 Rückmeldung & Backtracking: Einführung

Wir erhielten die Rückmeldung zur LB1. Dann ging es mit einem neuen Thema weiter: **Backtracking** am Beispiel des **Damenproblems**.

Ich habe die Einleitung zum Damenproblem gelesen und erste Schritte zur Lösung unternommen. Das Konzept des Backtrackings – also das systematische Ausprobieren mit Zurückgehen bei Sackgassen – ist ein interessanter Ansatz, der auf Rekursion aufbaut.

**Schwierigkeiten:** Das Damenproblem klingt zunächst einfach, aber die Implementierung des Backtrackings war anspruchsvoller. Wie man den Zustand beim Zurückgehen korrekt zurücksetzt, hat mir anfangs Mühe gemacht.

Auf diese Lösung bin ich am Schluss gekommen:

![Damenproblem](Arbeitsjournal-imgs/damenproblem.png)

---

## 17.04.2026 – Backtracking: Damenproblem lösen

Heute haben wir das Damenproblem schrittweise gelöst:

1. **Schritt 2:** Erste Teillösung mit Hilfstellung
2. **Schritt 3:** Lösung mit `nValid`, aber noch ohne vollständiges Backtracking
3. **Schritt 4:** Vollständige Lösung mit echtem Backtracking

Die schrittweise Herangehensweise mit Hilfstellung war sehr hilfreich. Ich habe gemerkt, wie wichtig es ist, das Problem in kleine Teilschritte zu zerlegen.

**Schwierigkeiten:** Der Übergang von Schritt 3 zu Schritt 4 war die grösste Hürde — der `nValid`-Ansatz ohne echtes Backtracking funktioniert nur eingeschränkt, und das vollständige Backtracking einzubauen hat einige Denkarbeit erfordert.

---

## 08.05.2026 – Einstieg: Funktionales Programmieren mit Java

Nach den Osterfeiertagen (03.04. Karfreitag, 15.05. Auffahrtsbrücke) ging es heute weiter mit einem neuen grossen Thema: **Funktionales Programmieren mit Java**.

Zuerst wurde gefragt, ob das persönliche Dossier/Lernjournal aktuell ist (war ein guter Reminder!). Dann haben wir eine erste Gegenüberstellung gemacht: Wie sieht Code imperativ aus, und wie sieht er funktional aus?

**Fazit:** Der Einstieg war spannend. Funktionales Programmieren denkt komplett anders — statt *wie* man etwas tut, beschreibt man *was* man will.

---

## 22.05.2026 – Funktionales Programmieren: Java-Umsetzungen & Funktionales Sortieren

Die LB2 wurde angekündigt:
- **Teil 1** (Theorie-Prüfung am 12.06): Funktionales Sortieren ohne Unterlagen, auf Papier, ca. 30 Min.
- **Teil 2** (Praxis-Abgabe am 19.06): Eigene Umsetzung — Funktionales Sortieren von strukturierten Daten

Heute haben wir erste Aufgaben zur funktionalen Programmierung in Java gelöst sowie eine Einführung ins **funktionale Sortieren** erhalten.

**Schwierigkeiten:** Der Wechsel vom bekannten imperativen Stil zu Lambda-Ausdrücken und Streams war anfangs verwirrend. Die Syntax sieht ungewohnt aus, und es braucht etwas Zeit, um zu verinnerlichen, wie `Comparator`, `sorted()`, `map()` und ähnliche Methoden zusammenspielen.

---

## 29.05.2026 – Funktionales Sortieren in Java

Wir haben das funktionale Sortieren von strukturierten Daten weiter vertieft. Ich habe praktische Aufgaben gelöst und begonnen, eigene Lösungen für die LB2-Abgabe vorzubereiten.

**Notiz:** Das Sortieren mit Streams und Lambdas macht nach etwas Übung tatsächlich Sinn — man schreibt weniger Code und der Ablauf ist klarer ausgedrückt.

![Screenshot: Stream-Sortierung – Code oder Output](Arbeitsjournal-imgs/stream_sortierung_output.png)

---

## 05.06.2026 – LB2 Teil 2: Start der Abgabeaufgabe

Heute haben wir offiziell mit der LB2-Abgabeaufgabe begonnen: **Funktionales Sortieren von strukturierten Daten**. Abgabe: 19.06.2026 am Ende des Unterrichts.

Gleichzeitig wurde die Theorie-Prüfung (LB2 Teil 1) für den 12.06. angekündigt.

Ich habe die Aufgabenstellung studiert und mit der Umsetzung begonnen. Das Ziel ist, eigene Lösungen zu entwickeln, die das Gelernte über funktionales Sortieren demonstrieren.

![Screenshot: LB2 – Projekt in der IDE](Arbeitsjournal-imgs/lb2_projekt_ide.png)

---

## 12.06.2026 – LB2: Theorie-Prüfung & Weiterarbeit an der Abgabe

Heute fand **LB2 Teil 1** statt: Funktionales Sortieren als schriftliche Prüfung, ohne Unterlagen, auf Papier, ca. 30 Minuten. Das Thema war das funktionale Sortieren mit Java — Lernziel 5 aus dem Modul.

Da ich mich nicht auf die Prüfung vorbereitet habe, habe ich dementsprechend eine schlechte Note bekommen. Ich habe eine 2 erwartet, aber es ist eine **3.8** rausgekommen, und ich bin positiv überrascht.

Den Rest der Lektion habe ich weiter an der **LB2-Abgabe (Teil 2)** gearbeitet: Eigene Umsetzung zum Thema Funktionales Sortieren von strukturierten Daten. Abgabetermin ist 19.06.2026 am Anfang des Unterrichts.

**Fazit:** Auch ohne gezielte Vorbereitung hat das Gelernte aus den letzten Wochen offenbar mehr gesessen als gedacht. Das zeigt mir, dass der praktische Umgang mit dem Stoff im Unterricht und bei der Abgabeaufgabe viel gebracht hat — auch wenn ich beim nächsten Mal lieber auf Nummer sicher gehen würde.

---

## 19.06.2026 – LB2: Abgabe & Einstieg Java Functional Interface

Der Abgabetag! Die **LB2-Abgabe (Teil 2)** wurde heute zu Beginn des Unterrichts eingereicht: eigene Umsetzung des funktionalen Sortierens von strukturierten Daten.

Danach haben wir direkt mit dem nächsten Thema weitergemacht: **Java Functional Interfaces**. Inhalte:
- Warming Up mit bekannten Beispielen
- Zu implementierende Methoden des Functional Interfaces
- Arten von Lambda Expressions

Das Thema schliesst gut an das funktionale Sortieren an — viele Konzepte wie `Comparator` sind ja selbst Functional Interfaces. Die formale Betrachtung, was ein Functional Interface überhaupt ist und welche eingebauten es gibt, war interessant.

---

## 26.06.2026 – LB2 Rückmeldung, LB3 & Java Functional Interface

Heute gab es die **Rückmeldung zur LB2**.

Ausserdem wurde **LB3** angekündigt: das persönliche Dossier/Lernjournal ist als Abgabe fällig — also dieses Dokument hier. Der Abgabetermin wurde bekanntgegeben, was ein klarer Reminder war, alles sauber zu dokumentieren.

Im Unterricht haben wir die **Java Functional Interfaces** weiter vertieft:
- Java Functional Interfaces (Theorie)
- Warming Up mit bekannten Beispielen
- Zu implementierende Methoden des Functional Interfaces
- Arten von Lambda Expressions
- Praktische Aufgaben zu Java Functional Interfaces (Aufgabenblatt 17.2)

**Fazit:** Functional Interfaces sind ein zentrales Konzept für funktionales Programmieren in Java. `Function`, `Predicate`, `Consumer`, `Supplier` — es gibt für jeden Anwendungsfall den passenden Typ.

---

## Fazit zum Modul

Das Modul 323 hat mir einen neuen Blick auf das Programmieren gegeben. Ich bin mit Rekursion gestartet — einem Konzept, das ich zunächst schwer greifen konnte — und habe mich von dort über Backtracking bis hin zum funktionalen Programmieren mit Java vorgearbeitet.

Am meisten mitgenommen habe ich das funktionale Paradigma: die Idee, Code nicht als Abfolge von Schritten zu schreiben, sondern als Beschreibung von Transformationen. Lambdas, Streams, Functional Interfaces — das sind Werkzeuge, die ich jetzt in eigenen Projekten einsetzen will.

Die Lernkurve war manchmal steil, aber rückblickend hat der Unterricht gut aufgebaut. Auch die Momente, wo ich weniger vorbereitet war (wie bei der LB2-Theorie-Prüfung), haben gezeigt, dass das praktische Arbeiten mit dem Stoff mehr bringt als reines Auswendiglernen.

---

*Letzte Aktualisierung: 26.06.2026*
