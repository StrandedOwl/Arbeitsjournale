// PriceCalculatorTest.java
public class PriceCalculatorTest {
    static void assertAlmost(String name, double actual, double expected) {
        double eps = 0.0001;
        if (Math.abs(actual - expected) < eps) {
            System.out.println(name + ": OK (" + actual + ")");
        } else {
            System.out.println(name + ": FAIL expected " + expected + " but got " + actual);
        }
    }

    static double expectedPrice(double baseprice, double specialprice, double extraprice, int extras, double discount) {
        double addonDiscount = extras >= 5 ? 15 : (extras >= 3 ? 10 : 0);
        double base = baseprice * (1 - discount / 100.0);
        double extra = extraprice * (1 - addonDiscount / 100.0);
        return base + specialprice + extra;
    }

    static void run(String name, double baseprice, double specialprice, double extraprice, int extras, double discount) {
        PriceCalculator calc = new PriceCalculator();
        double actual = calc.calculatePrice(baseprice, specialprice, extraprice, extras, discount);
        double expected = expectedPrice(baseprice, specialprice, extraprice, extras, discount);
        assertAlmost(name, actual, expected);
    }

    public static void main(String[] args) {
        run("T1 Basis ohne Extras", 30000, 1500, 2000, 0, 5);
        run("T2 3 Extras -> 10%  ",   30000, 1500, 4000, 3, 0);
        run("T3 5 Extras -> 15%  ",   50000, 0,    10000, 5, 10);
        run("T4 Rabatt-Konflikt  ",  40000, 2500, 3000,  4, 20);
        run("T5 Kleinfall        ",        10000, 0,    1000,  2, 0);
    }
}
