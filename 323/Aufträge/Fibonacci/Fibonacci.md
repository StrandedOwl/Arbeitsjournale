# Fibonacci mit Rekursion

## Problem

Die Fibonacci-Folge ist eine Zahlenreihe, bei der jede Zahl die Summe der zwei vorherigen Zahlen ist.

Beispiel

```
0, 1, 1, 2, 3, 5, 8, 13
```

Formel

```
F(n) = F(n-1) + F(n-2)
```

---

# Methoden-Signatur

```
fibonacci(n)
```

Parameter

* `n` → Position der Fibonacci-Zahl

Rückgabe

* die Fibonacci-Zahl an Position `n`

---

# Abbruchbedingung

```python
if n <= 1:
    return n
```

Wenn `n` **0 oder 1** ist, wird der Wert direkt zurückgegeben.
Hier endet die Rekursion.

---

# Rekursiver Schritt

Die Funktion ruft sich selbst zweimal auf.

```
fibonacci(n - 1) + fibonacci(n - 2)
```

Die aktuelle Zahl ist die **Summe der zwei vorherigen Zahlen**.

---

# Treppe ab

Beispiel

```
fibonacci(5)
```

Aufrufe

```
fibonacci(5)
fibonacci(4) + fibonacci(3)
fibonacci(3) + fibonacci(2)
fibonacci(2) + fibonacci(1)
```

Die Funktion geht immer weiter **nach unten**.

---

# Treppe auf

Wenn `n` 1 oder 0 erreicht, beginnt die Rückgabe.

```
fibonacci(2) = 1
fibonacci(3) = 2
fibonacci(4) = 3
fibonacci(5) = 5
```

Die Werte werden **beim Zurückgehen zusammengezählt**.

---

# Fazit

Die Fibonacci-Funktion nutzt Rekursion, indem sie jede Zahl aus den zwei vorherigen berechnet. Die Rekursion endet, wenn `n` 0 oder 1 erreicht. Danach werden die Ergebnisse der rekursiven Aufrufe addiert.
