# Aufgabe: Tutorial-Inhalte erklären und anwenden

## Ausgangslage

```java
List<String> stringList = List.of("Apfel", "Birne", "Orange", "Quitte");
```

Ziel: Nur "Apfel" und "Orange" ausgeben.

---

## 1. Filtern mit For-Loop vs. Stream

### Mit einem For-Loop – grobe Schritte

1. **Jedes Element durchgehen** – die Schleife iteriert über alle Einträge der Liste.
2. **Bedingung prüfen** – bei jedem Element: "Ist es gleich `Apfel` ODER gleich `Orange`?"
  - Wichtig: String-Vergleich in Java mit `.equals()`, nicht mit `==`.
3. **Bedingte Ausgabe** – nur wenn die Bedingung wahr ist, wird das Element ausgegeben.

### Mit einem Stream – grobe Schritte

1. **Stream erzeugen** – aus der Liste eine Stream-Quelle erstellen (`.stream()`).
2. **Zwischenoperation anwenden** – `.filter(...)` behält nur Elemente, die die Bedingung erfüllen.
3. **Terminaloperation ausführen** – z.B. `.forEach(...)` löst die Pipeline aus und gibt die Ergebnisse aus.

### Vergleich


| Aspekt                          | For-Loop          | Stream                |
| ------------------------------- | ----------------- | --------------------- |
| Stil                            | imperativ ("wie") | deklarativ ("was")    |
| Kontrollfluss                   | explizit sichtbar | in Methoden versteckt |
| Lesbarkeit bei einfachen Fällen | vertraut          | kompakter             |


---

## 2. Das Predicate-Interface

### Was ist es?

`Predicate<T>` ist ein **funktionales Interface** aus `java.util.function`.
Es repräsentiert eine Aussage/Bedingung über einen Wert vom Typ `T` –
eine Frage, die mit Ja oder Nein beantwortet wird.

### Abstrakte Methode


| Eigenschaft     | Wert                   |
| --------------- | ---------------------- |
| **Name**        | `test`                 |
| **Parameter**   | ein Objekt vom Typ `T` |
| **Rückgabetyp** | `boolean`              |


Signatur: `boolean test(T t)`

### Zusammenhang mit Streams

Die Stream-Methode `filter(...)` erwartet als Argument ein `Predicate<T>`.
Ein Lambda-Ausdruck wie `s -> s.equals("Apfel")` erfüllt dieses Interface,
weil es genau die Form hat: ein Parameter rein, ein boolean raus.

---

## 3. Die Stream-Methode `map`

> ACHTUNG: Java kennt sowohl die Collection `Map` (Key-Value-Datenstruktur)
> als auch die Stream-Methode `map`. Hier geht es um die **Stream-Methode**.

### Was macht `map`?

`map` **transformiert** jedes Element eines Streams in ein anderes Element.
Sie nimmt eine Funktion entgegen, wendet diese auf jedes Element an und
liefert einen neuen Stream mit den transformierten Ergebnissen.

Analogie: Stell dir ein Förderband vor. Jedes Objekt, das vorbeikommt,
wird durch eine Maschine verändert (z.B. ein Nachname wird zu einer E-Mail-Adresse).
Am Ende kommt ein neues Förderband heraus – mit den veränderten Objekten.

### Rückgabetyp von `map`

`map` gibt einen **Stream** zurück – genauer: `Stream<R>`, wobei `R` der Typ
der transformierten Elemente ist.

- Eingabe: `Stream<T>` (z.B. `Stream<String>` mit Nachnamen)
- Ausgabe: `Stream<R>` (z.B. `Stream<String>` mit E-Mail-Adressen)

`map` ist eine **Zwischenoperation** (intermediate operation) – der zurückgegebene
Stream muss noch mit einer Terminaloperation abgeschlossen werden.

### Unterschied zwischen `stream()` und `map`

| Aspekt | `stream()` | `map(...)` |
|--------|-----------|------------|
| **Zweck** | Erzeugt einen Stream aus einer Datenquelle (z.B. Liste) | Transformiert Elemente innerhalb eines bestehenden Streams |
| **Wo aufgerufen?** | Auf einer Collection (z.B. `list.stream()`) | Auf einem bereits existierenden Stream |
| **Rolle in der Pipeline** | **Startpunkt** – öffnet die Pipeline | **Zwischenschritt** – verarbeitet Daten weiter |
| **Argument** | keines | eine Funktion (`Function<T, R>`) |

Kurzformel: `stream()` = "Quelle öffnen", `map()` = "jedes Element umwandeln".

---

## 4. Anwendung: Nachnamen zu E-Mail-Adressen transformieren

### Ausgangslage

```java
List<String> memberList = List.of("Muster", "Keller", "Winkler");
```

### Gewünschter Output

```
Muster@lernende.bbw.ch
Keller@lernende.bbw.ch
Winkler@lernende.bbw.ch
```

### Lösungsansatz (Schritte)

1. **Stream erzeugen** – `memberList.stream()`
2. **Elemente transformieren** – `.map(...)` mit einem Lambda, das an jeden
   Nachnamen den String `@lernende.bbw.ch` anhängt (String-Konkatenation mit `+`)
3. **Ausgabe auslösen** – `.forEach(System.out::println)` als Terminaloperation

### Hinweise

- Das Lambda in `map` nimmt einen String (Nachname) entgegen und gibt einen
  neuen String (Nachname + Domain) zurück.
- `System.out::println` ist eine **Method Reference** – eine Kurzschreibweise
  für `s -> System.out.println(s)`.
- Die ganze Pipeline ist eine einzige verkettete Anweisung (fluent API).

---

## Reflexionsfragen

- Warum ist `==` für String-Vergleiche in Java ungeeignet?
- Was passiert, wenn man bei einem Stream keine Terminaloperation aufruft?
- Welche weiteren Methoden bietet das `Predicate`-Interface neben `test`? (Tipp: `and`, `or`, `negate`)
- Was würde passieren, wenn du nach `map` noch ein `filter` einhängst – in welcher Reihenfolge werden die Operationen ausgeführt?
- Könnte man `map` auch verwenden, um den Typ zu ändern (z.B. String → Integer)?

