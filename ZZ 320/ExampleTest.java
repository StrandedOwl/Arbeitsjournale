import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

public class ExampleTest {

    @BeforeEach
    void setUp() {
        System.out.println("Setup vor jedem Test");
    }

    @AfterEach
    void tearDown() {
        System.out.println("Aufräumen nach jedem Test");
    }

    @Test
    void test1() {
        System.out.println("Test 1 wird ausgeführt");
    }

    @Test
    void test2() {
        System.out.println("Test 2 wird ausgeführt");
    }

    // Die Annotation @Test markiert eine Methode als Testmethode, die von JUnit
    // automatisch ausgeführt wird, um Funktionen oder Verhalten zu prüfen.

    @Test
    void testAddition() {
        assertEquals(5, 2 + 3); // Prüft, ob das Ergebnis korrekt ist.
    }

    // 1. assertEquals(expected, actual)
    // Verwendet, um zu prüfen, ob zwei Werte gleich sind.

    @Test
    void testAssertEquals() {
        int result = 2 + 3;
        assertEquals(5, result); // Test besteht, wenn result 5 ist.
    }

    // 2. assertTrue(condition)
    // Verwendet, um sicherzustellen, dass eine Bedingung wahr ist.

    @Test
    void testAssertTrue() {
        boolean isActive = true;
        assertTrue(isActive); // Test besteht, wenn isActive true ist.
    }

    // 3. assertFalse(condition)
    // Verwendet, um sicherzustellen, dass eine Bedingung falsch ist.

    @Test
    void testAssertFalse() {
        boolean isAvailable = false;
        assertFalse(isAvailable); // Test besteht, wenn isAvailable false ist.
    }

    // 4. assertNotNull(object)
    // Verwendet, um sicherzustellen, dass ein Objekt nicht null ist.

    @Test
    void testAssertNotNull() {
        String text = "JUnit";
        assertNotNull(text); // Test besteht, wenn text nicht null ist.
    }

}
