# Testkonzept LB2 (M450)

## SW Architektur (Skizze)
Testcases (PHPUnit)
  -> MyFancyClass (Business Logik)
      -> RandomProvider (Schnittstelle, wird gemocked)

## Zu testende Komponente
MyFancyClass

## Zu testende Features
- shortString: Texte kuerzen mit optionalem Ending und Grenzfaellen
- calcAverage: Durchschnitt berechnen, Eingaben validieren
- getOpposite: Array<->String Konvertierung mit Delimiter
- getLuckyNumber: Schnittstelle RandomProvider nutzen (Mocking)

## Testumgebung
- PHP 8.2.x
- PHPUnit 10.x
- Lokale Ausfuehrung ueber CLI und IDE
- GitLab CI Pipeline fuer automatische Tests

## Planung (TDD)
- Tests ausfuehren (Red)
- Minimale Implementierung bis Tests gruen sind (Green)
- Refactor: Struktur, Namen, Wiederverwendbarkeit (Refactor)
- Danach: Mocking-Test + Pipeline + Coverage
