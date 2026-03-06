# Quick Sort mit Rekursion

## Problem

Quick Sort ist ein Algorithmus, der eine Liste von Zahlen sortiert. Er funktioniert nach dem Prinzip **Teilen und Rekursion**.

---

## Methoden-Signatur

```python
quicksort(arr)
```

Parameter

* `arr` → Liste mit Zahlen, die sortiert werden soll

Rückgabe

* eine **sortierte Liste**

---

## Abbruchbedingung

```python
if len(arr) <= 1:
    return arr
```

Wenn die Liste **0 oder 1 Element** enthält, ist sie bereits sortiert.
Die Rekursion stoppt an dieser Stelle.

---

## Rekursiver Schritt

1. Wähle ein **Pivot-Element** (hier das erste Element der Liste).
2. Teile die Liste in zwei neue Listen:

   * **left** → alle Elemente kleiner oder gleich dem Pivot
   * **right** → alle Elemente grösser als das Pivot
3. Sortiere beide Listen wieder mit **quicksort()**.

```python
return quicksort(left) + [pivot] + quicksort(right)
```

---

## Treppe ab (Rekursion geht tiefer)

Beispiel Liste

```
[7,2,9,1,5,3]
```

Pivot = 7

Aufteilung

```
left  = [2,1,5,3]
right = [9]
```

Dann wird wieder aufgerufen

```
quicksort([2,1,5,3])
```

Die Listen werden immer **kleiner**.

---

## Treppe auf (Rückgabe der Werte)

Wenn die Liste nur noch **1 Element** hat, stoppt die Rekursion.
Danach werden die Teillisten wieder zusammengesetzt.

Beispiel Ergebnis

```
[3,5]
→ [1,2,3,5]
→ [1,2,3,5,7,9]
```

---

## Fazit

Quick Sort verwendet Rekursion, um eine Liste zu sortieren. Die Liste wird mit einem Pivot-Element in kleinere Teile aufgeteilt. Diese Teile werden rekursiv sortiert, bis nur noch einzelne Elemente übrig bleiben. Danach werden die sortierten Listen wieder zusammengesetzt.
