# Lernjournal M450 – Applikationen testen

**Name:** Andrin Heinis 

## Kurzbeschreibung
In M450 lerne ich, aus einer Testbasis ein Testkonzept abzuleiten, Testfaelle zu planen und umzusetzen, Ergebnisse zu dokumentieren und Schnittstellen sicher zu prüfen.

## Lernziele (Auszug)
- Testkonzept auf Basis von Anforderungen erstellen  
- Testumfeld beschreiben (z. B. Browser, Versionen, Daten)  
- Testarten und Testfaelle definieren, inkl. automatisierter Unit-Tests (PyTest)  
- Black-Box-Tests planen und durchfuehren  
- APIs testen und Postman-Tests automatisieren  
- Linter einsetzen und Code Reviews durchfuehren  
- Test Driven Development verstehen und anwenden  
- Testdaten vorbereiten und pflegen

## Ressourcen
- TBZ GitLab m450  
- ICT Modul 450 „Applikationen testen“  
- BZZ Modulwiki m450


## Tag 1 – 22.08.2025

**Gemacht**

* Modul 450 gestartet, GitLab-Link gesetzt, Einfuehrung gelesen.
* Grundlagen Testing gelesen (Begriffe: Testfall, Orakel, Testdaten).
* Uebungen Grundlagen **Aufg. 1–3** geloest.
* `PriceCalculator` implementiert + einfacher Konsolen-Tester (`PriceCalculatorTest.java`, 5 Faelle).

**Gelernt**

* Rabatte getrennt denken: Produkt-Rabatt vs. Addon-Rabatt.
* Epsilon-Vergleich bei Doubles nutzen.
* Klare Parameter helfen spaeter beim Testen.

**Auffaellig**

* Addon-Rabatt ab 3/5 Extras korrekt angewandt, aber noch keine Negativ-Checks (keine Validierung fuer negative Preise).

---

## Tag 2 – 29.08.2025

**Gemacht**

* HA Kontrolle, Grundlagen abgeschlossen.
* **Teststrategie** gelesen und eigene Kurzstruktur skizziert: Ziel, Scope, Risiken, Testarten, Testdaten, Rollen, Tools, DoD.
* Uebungen Teststrategie **Aufg. 1–2** geloest.
* Bank-Projekt (Maven) erstellt: `Account`, `Bank`, `Counter`, `Currency`, `Main`.

**Gelernt**

* Menuefuehrung mit `Scanner`, Input-Validierung via Regex.
* Trennung Fachlogik (`Account`, `Bank`) vs. IO (`Counter`) macht Tests einfacher.

**Auffaellig**

* Regex in `chooseAccount()` ist zu locker; besser `^(\\d+|[aewq])$`.
* `AccountExeption` Schreibfehler, einheitlich `AccountException`.

---

## Tag 3 – 05.09.2025

**Gemacht**

* Repo/GitHub aktualisiert, Journal ergaenzt.
* Teststrategie **Aufg. 3** geloest (Abnahmekriterien, Metriken).
* Bank erweitert:

  * Einzahlen, Abheben, Kontostand.
  * Ueberweisen inkl. einfacher USD/EUR/CHF-Umrechnung.
  * Kontenliste, anderes Konto waehlen, Konto loeschen mit Bestaetigung.
  * Wechselkurs-Abfrage vorbereitet: `ExchangeRateOkhttp` mit OkHttp + Gson.

**Gelernt**

* Fehlerfuehrung: eigene Exception-Meldungen sind verstaendlich fuer User.
* Umrechnung nur an einem Ort halten (Single Source of Truth).
* API-Keys niemals im Code; per Env-Var laden.

**Auffaellig**

* `convertCurrency()` deckt nicht alle Paare ab; lieber Map oder direkt API nutzen.
* Geldwerte spaeter auf `BigDecimal` umstellen (Rundung, Genauigkeit).

---
