# TESTSTRATEGIE

Kurze Beschreibung: Konsolenbasierte Bank-Software mit Kontenverwaltung, Ein-/Auszahlungen, Überweisungen, lokaler Waehrungsumrechnung und externem Wechselkurs-Lookup.

## Umfang & Annahmen

* Getestet wird die CLI-Anwendung (Benutzersicht) und die Kernlogik (Funktionen/Klassen).
* Geldwerte werden exakt behandelt; Ein-/Auszahlungen und Transfers sind atomar.
* Wechselkurse: lokal (fixe Umrechnung) und extern (HTTP+JSON).

## Black-Box Testfaelle (geplant, manuell)

| ID    | Bereich                | Voraussetzung           | Eingabe/Schritte                           | Erwartet                                           |
| ----- | ---------------------- | ----------------------- | ------------------------------------------ | -------------------------------------------------- |
| BB-01 | Menü                  | App laeuft              | `x` oder leer bei Haupteingabe             | Fehlermeldung, erneute Eingabe                     |
| BB-02 | Alle Konten            | Seed-Daten vorhanden    | `a`                                        | Liste mit IDs, Namen, Waehrungen                   |
| BB-03 | Konto erstellen        | –                       | `e`, Name `Heinis`, Waehrung `CHF`         | Neues Konto mit neuer ID, Saldo 0.00 CHF           |
| BB-04 | Konto anzeigen         | Konto existiert         | Kontonummer eingeben, Details anzeigen     | Korrekte Anzeige Name/Waehrung/Saldo               |
| BB-05 | Einzahlen ok           | Konto existiert         | Aktion „Einzahlen“, Betrag `50`            | Saldo erhoeht sich um 50.00                        |
| BB-06 | Einzahlen ungültig    | Konto existiert         | Betrag `-10` oder `abc`                    | Fehlermeldung, keine Aenderung                     |
| BB-07 | Abheben ok             | Saldo >= Betrag         | „Abheben“, `30`                            | Saldo reduziert sich um 30.00                      |
| BB-08 | Abheben zu hoch        | Saldo < Betrag          | „Abheben“, `9999`                          | Meldung „unzureichendes Guthaben“, keine Aenderung |
| BB-09 | Überweisen ok         | 2 Konten, genug Saldo   | „Überweisen“, Ziel-ID gültig, `25`       | Quelle −25, Ziel +25                               |
| BB-10 | Überweisen Ziel fehlt | Quelle existiert        | Ziel-ID falsch                             | Fehlermeldung, keine Aenderung                     |
| BB-11 | Überweisen Betrag ung | –                       | Betrag `0`/negativ/Text                    | Fehlermeldung                                      |
| BB-12 | Konto loeschen         | Konto existiert         | „Loeschen“ bestaetigen                     | Konto nicht mehr abrufbar/gelistet                 |
| BB-13 | Waehrung lokal         | –                       | Lokale Umrechnung (z. B. USD→CHF, CHF→USD) | Betrag gemaess Ratio umgerechnet                   |
| BB-14 | Wechselkurs API ok     | Netz verfügbar         | `w`, z. B. `CHF USD`                       | Ausgabe „1 CHF = <Wert> USD“                       |
| BB-15 | Wechselkurs API Fehler | Netz down/Format falsch | `w`, z. B. `CHFUSD`                        | Sinnvolle Fehlermeldung, kein Crash                |
| BB-16 | Formatierung           | Konto existiert         | Kontostand/Listen anzeigen                 | Beträge mit 2 Nachkommastellen                     |
| BB-17 | Session Ende           | –                       | `q`                                        | „Auf Wiedersehen!“, sauberes Beenden               |

## White-Box Testziele (geplant, Unit/Integration)

> Konkrete Methodennamen gemaess Codestruktur; Logik testbar halten.

* **Account**

  * `deposit(amount)` – Betrag > 0, Saldo steigt exakt
  * `withdraw(amount)` – true/false Pfad (genug/zu wenig Saldo)
* **Bank**

  * `createAccount(name, currency)` – fortlaufende IDs, Initialsaldo 0
  * `getAccount(id)` – Treffer / nicht gefunden
  * `deleteAccount(id)` – entfernt Konto, Folgemethoden reagieren korrekt
* **Transfer/Counter-Logik**

  * `transferAmount(source, target, amount)` – Salden korrekt, Kantenfaelle (0/negativ, Ziel fehlt, unzureichender Saldo)
  * `convertCurrency(amount, from, to)` – definierte Paare, Default-Zweig ohne Umrechnung
* **ExchangeRate (HTTP+JSON)**

  * `getExchangeRate(from, to)` – gültige Antwort wird geparst
  * Fehlerpfade: Timeout/Exception → Rückgabe- oder Fehlerbehandlung
* **Utility/Validation**

  * Parsing von Benutzereingaben (Zahl/Text), Rundung, Waehrungscode-Check

## Nicht-funktionale Tests (geplant, stichprobenartig)

* **Robustheit**: ungülitge Eingaben, leere Eingaben, sehr grosse Zahlen.
* **Fehlermeldungen**: verstaendlich, kein Stacktrace für User.
* **Stabilitaet**: wiederholte Ein-/Auszahlungen/Überweisungen ohne Drift.

## Verbesserungen / Best Practices (empfohlen)

* Geld mit **BigDecimal**, einheitliche Rundung (z. B. HALF\_EVEN).
* **Input** von **Business-Logik** trennen (leicht testbar, weniger Scanner-Abhaengigkeit).
* Abhaengigkeiten (HTTP-Client) **injizieren**, damit sie in Tests gemockt werden koennen.
* **Eigene Exceptions** für Fachfehler (z. B. `InsufficientFundsException`).
* Einheitliche **Fehlerobjekte/Antworten** und Nutzertexte.
* **Logging** ohne Geheimnisse; klare Ereignisse bei Transaktionen.
* **Test-Setup**: JUnit 5, Mockito, JaCoCo (Coverage), strukturierte Testdaten-Builder.

## Manuelle Durchführung (Kurzleitfaden)

1. App starten, Hauptmenü prüfen (BB-01/-02).
2. Konto erstellen (BB-03), Ein-/Auszahlung (BB-05/-06/-07/-08).
3. überweisung (BB-09/-10/-11).
4. Waehrung lokal und API (BB-13/-14/-15).
5. Anzeige-/Format-Checks (BB-16) und Beenden (BB-17).
6. Beobachtungen festhalten (Pass/Fail, Ist-/Soll-Wert).
