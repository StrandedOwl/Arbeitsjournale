# Aufgaben

Arbeiten Sie zu zweit an diesen Aufgaben.
Stellen Sie sicher, dass Ihre Lösungen in Ihrem Repository abgelegt sind.
Zeigen Sie Ihre Lösungen anschliessend der Lehrperson.

## Aufgabe 1

Welche Formen von Tests kennen Sie aus der Informatik?
Arbeiten Sie zu zweit und erläutern Sie mind. drei Beispiele, die Sie aus der Praxis kennen.
Wie werden die Tests durchgeführt?

**Unit-Tests, Integrationstests, Funktionstests, End-to-End-Tests, Akzeptanztests, Leistungstests und Smoke-Tests**

## Aufgabe 2

Nennen Sie ein Beispiel eines SW-Fehlers und eines SW-Mangels. Nennen Sie ein Beispiel für einen hohen Schaden bei einem SW-Fehler.

**SW = Software**

**Beispiel SW-Fehler (Software-Fehler): In einer Banking-App ist die Zinsberechnung falsch programmiert, sodass der Code statt 5 % nur 0.5 % berechnet.**

**Beispiel SW-Mangel (Software-Mangel): Die gleiche App liefert zwar richtige Zinsen, aber sie zeigt keine Übersichtsgrafik an, obwohl dies in den Anforderungen gefordert war.**

**Beispiel hoher Schaden bei einem SW-Fehler: Ein Flugsteuerungssystem hat einen Berechnungsfehler, der dazu führt, dass das Flugzeug im falschen Winkel startet – das kann zu einem Absturz mit Menschenleben und hohen finanziellen Verlusten führen.**

## Aufgabe 3

Eine Software gliedert sich in der Regel in eine Reihe von Teilsystemen, die wiederum aus einer Vielzahl elementarer
Komponenten besteht. Wir haben im V-Modell gesehen, dass es verschiedene Teststufen gibt. Wir wollen in diesem
Zusammenhang nun ein Beispiel der untersten Stufe anschauen.

**Ein passendes Beispiel wäre:**
- Software: Online-Shop <br>
- Teilsystem: Warenkorb<br>
- Komponente (unterste Stufe): Funktion add_to_cart(product_id, quantity)<br>

**Auf dieser Stufe würde man Unit-Tests schreiben, um sicherzustellen, dass:**
- beim Hinzufügen eines Produkts die richtige Menge gespeichert wird,
- bei quantity = 0 nichts in den Warenkorb gelegt wird,
- bei ungültiger product_id eine Fehlermeldung zurückkommt.


**Beispiel Test in der Klasse Preisberechnung**

In der Auto-Verkauf Software werden Preise mit Rabatten versehen.
Wir haben folgende Elemente und Regeln:
Es besteht ein Grundpreis (_baseprice_), abzüglich Händlerrabatt (_discount_).
Dazu kommen Sondermodellaufschlag (_specialprice_) und der Preis für weitere Zusatzaustattungen (_extraprice_).
Wenn drei oder mehr Zusatzausstattungen (_extras_) ausgewählt werden, dann erfolgt ein Rabatt von 10% auf diesen
Ausstattungen. Wenn es fünf oder mehr Zusatzausstattungen sind, dann ist der Rabatt bei 15%.
Der Händlerrabatt bezieht sich auf den Grundpreis. Der Zubehörrabatt gilt nur für den Preis der Zubehörteile.
Ein Code würde somit so aussehen:

`

        double calculatePrice(double baseprice, double specialprice, double extraprice, int extras, double discount) {
            double addon_discount;
            double result;

            if (extras >= 3)
                addon_discount = 10;
            else if (extras >= 5)
                addon_discount = 15;
            else
                addon_discount = 0;

            if (discount > addon_discount)
                addon_discount = discount;

            result = baseprice/100.0 * (100-discount) + specialprice
                    + extraprice/100.0 * (100-addon_discount);

            return result;
        }

`

Setzen Sie diesen Code in Ihrer Entwicklerumgebung um. Erstellen Sie nun einen entsprechenden _Testtreiber_, um diese
Preisberechnung zu testen. Ein Testtreiber ist ein Programm, das die jeweiligen Schnittstellenaufrufe (Methoden-Aufruf)
ausführt und anschliessend das Resultat zurückerhält. Skizzenhaft würde das so aussehen:

`

    boolean test_calculate_price(){

        double price;
        boolean test_ok = true;

        < your code>

    }

`
Stellen Sie Ihre Tests ins Repository und zeigen Sie Ihre Lösung der Lehrperson.

## Aufgabe 3 - Bonus

Das Programmstück ist fehlerhaft ;) Finden Sie den Fehler im Code. Was müsste man korrigieren?
