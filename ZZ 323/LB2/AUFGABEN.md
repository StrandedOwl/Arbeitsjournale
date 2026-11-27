# LB2 – Aufgabenübersicht: Funktionales Sortieren

Alle Aufgaben sind im Code mit `// Aufgabe X: ...` markiert.  
Eine Aufgabe kann an mehreren Orten vorkommen – alle Orte sind unten aufgeführt.

---

## Pflichtanforderungen

### Aufgabe 1: Datenklasse
> Klasse mit mindestens 5 Attributen und 4 verschiedenen Datentypen (2 davon nicht-primitiv/nicht-Wrapper)

| Datei | Ort |
|---|---|
| [Customer.java](Sortieren/src/main/java/ch/bbw/pr/Customer.java) | Klassendeklaration – 7 Attribute, Typen: `int`, `double`, `String`, `LocalDate`, `Pet` |

---

### Aufgabe 2: Datengenerierung
> Mindestens 100 zufällig generierte, reproduzierbare Datensätze

| Datei | Ort |
|---|---|
| [Main.java](Sortieren/src/main/java/ch/bbw/pr/Main.java) | `main()` – Aufruf von `generateCustomers(100)` |
| [Main.java](Sortieren/src/main/java/ch/bbw/pr/Main.java) | Methode `generateCustomers()` – Implementierung mit `Random(42)` |

---

### Aufgabe 3: Abgeleitete Klasse (Teil 1)
> Comparator als eigene Klasse, die `Comparator<T>` implementiert

| Datei | Ort |
|---|---|
| [CustomerByLastnameFirstname.java](Sortieren/src/main/java/ch/bbw/pr/CustomerByLastnameFirstname.java) | Klassendeklaration – `implements Comparator<Customer>` |
| [Main.java](Sortieren/src/main/java/ch/bbw/pr/Main.java) | Abschnitt `TEIL 1a` – `new CustomerByLastnameFirstname()` als Argument |

---

### Aufgabe 4: Anonyme Klasse (Teil 1)
> Comparator als anonyme innere Klasse (`new Comparator<T>() { ... }`)

| Datei | Ort |
|---|---|
| [Customer.java](Sortieren/src/main/java/ch/bbw/pr/Customer.java) | Feld `BY_NAME_ANONYM` – statische anonyme Klasse |
| [Main.java](Sortieren/src/main/java/ch/bbw/pr/Main.java) | Abschnitt `TEIL 1b` – anonyme Klasse direkt als Argument |

---

### Aufgabe 5: Lambda Expression (Teil 1)
> Comparator als einzeiliger Lambda-Ausdruck `(o1, o2) -> ...`

| Datei | Ort |
|---|---|
| [Customer.java](Sortieren/src/main/java/ch/bbw/pr/Customer.java) | Feld `BY_BIRTHDATE_LAMBDA` – statischer Lambda-Comparator |
| [Main.java](Sortieren/src/main/java/ch/bbw/pr/Main.java) | Abschnitt `TEIL 1c` – Lambda direkt als Argument |

---

### Aufgabe 6: Comparator Chain (Teil 1)
> Comparatoren mit `comparing(...).thenComparing(...)` verkettet

| Datei | Ort |
|---|---|
| [Customer.java](Sortieren/src/main/java/ch/bbw/pr/Customer.java) | Feld `BY_NAME_THEN_BIRTHDATE_DESC` – statische Chain |
| [Main.java](Sortieren/src/main/java/ch/bbw/pr/Main.java) | Abschnitt `TEIL 1d` – Chain direkt als Argument |

---

### Aufgabe 7: Alle Attribute sortiert (Teil 2)
> Jedes Attribut mindestens einmal als Sortierkriterium verwendet

| Datei | Ort |
|---|---|
| [Main.java](Sortieren/src/main/java/ch/bbw/pr/Main.java) | Abschnitt `TEIL 2` – je eine Sortierung für `id`, `lastname`, `firstname`, `birthdate`, `size`, `phone`, `pet.name` |

---

### Aufgabe 8: Mehrstufige Sortierung (Teil 2)
> Mehrere Kriterien mit `.thenComparing()` hintereinander

| Datei | Ort |
|---|---|
| [Main.java](Sortieren/src/main/java/ch/bbw/pr/Main.java) | Abschnitt `Mehrstufige Sortierungen` – z.B. Nachname → Vorname → Geburtstag desc |

---

### Aufgabe 9: Natural Order (Teil 2)
> `Comparable<T>` implementieren und mit `naturalOrder()` nutzen

| Datei | Ort |
|---|---|
| [Customer.java](Sortieren/src/main/java/ch/bbw/pr/Customer.java) | Methode `compareTo()` – Natural Order nach ID |
| [Pet.java](Sortieren/src/main/java/ch/bbw/pr/Pet.java) | Methode `compareTo()` – Natural Order nach Tierart, dann Name |
| [Main.java](Sortieren/src/main/java/ch/bbw/pr/Main.java) | Abschnitt `Natural Order` – `Comparator.naturalOrder()` angewendet |

---

### Aufgabe 10: Reverse Order (Teil 2)
> Absteigende Sortierung mit `reverseOrder()` und `.reversed()`

| Datei | Ort |
|---|---|
| [Main.java](Sortieren/src/main/java/ch/bbw/pr/Main.java) | Abschnitt `Reverse Order` – `reverseOrder()`, `.reversed()` und kombinierte Beispiele |

---

## Erweiterte Anforderungen (freiwillig)

### Aufgabe 11: Zwei Datenklassen mit Assoziation (Erweiterung 1)
> Datenstruktur aus zwei Klassen, verbunden über ein Attribut

| Datei | Ort |
|---|---|
| [Pet.java](Sortieren/src/main/java/ch/bbw/pr/Pet.java) | Klassendeklaration – zweite Datenklasse |
| [Customer.java](Sortieren/src/main/java/ch/bbw/pr/Customer.java) | Feld `pet` – Assoziation Customer → Pet |

---

### Aufgabe 12: Sortieren mit Assoziation (Erweiterung 1)
> Sortierung über `c.getPet().getX()` – Zugriff auf Attribute der assoziierten Klasse

| Datei | Ort |
|---|---|
| [Main.java](Sortieren/src/main/java/ch/bbw/pr/Main.java) | Abschnitt `ERWEITERUNG 1` – Sortierungen nach `Pet.name`, `Pet.species`, `Pet.age`, `Pet.weight` |

---

### Aufgabe 13: Tiefes Eintauchen – Natural Order intern (Erweiterung 2, schwer)
> Wie wendet Java `Comparable` beim Sortieren intern an? (`ComparableTimSort` vs `NaturalOrderComparator`)

| Datei | Ort |
|---|---|
| [SortingDeepDive.java](Sortieren/src/main/java/ch/bbw/pr/SortingDeepDive.java) | Methode `demoNaturalOrder()` |

---

### Aufgabe 14: Tiefes Eintauchen – Reverse Order intern (Erweiterung 2, schwer)
> Wie funktioniert `.reversed()` und `reverseOrder()` intern? (`ReverseComparator`, Argumenttausch)

| Datei | Ort |
|---|---|
| [SortingDeepDive.java](Sortieren/src/main/java/ch/bbw/pr/SortingDeepDive.java) | Methode `demoReverseOrder()` |

---

### Aufgabe 15: Tiefes Eintauchen – TimSort (Erweiterung 2, schwer)
> Wie sortiert Java intern? Runs, BinaryInsertionSort, stabiles Merge, Galloping, Best/Worst Case

| Datei | Ort |
|---|---|
| [SortingDeepDive.java](Sortieren/src/main/java/ch/bbw/pr/SortingDeepDive.java) | Methode `demoTimSort()` |
