
public class test1 {

    public static void main(String[] args) {
        int tiefe = 4;
        System.out.println("Start in main()");
        upro(tiefe);
        System.out.println("Zurück in main(): fertig");
    }

    static void upro(int n) {
        System.out.println("upro(" + n + ") aufgerufen");

        if (n == 0) {
            System.out.println("Abbruchbedingung erreicht -> return");
            return;
        }

        upro(n - 1);
        System.out.println("Rückkehr aus upro(" + n + ")");
    }
}
