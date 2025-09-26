package ch.tbz.m450.testing.tools;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class StudentApiTests {

    @LocalServerPort
    int port;

    @BeforeEach
    void setup() {
        RestAssured.baseURI = "http://localhost";
        RestAssured.port = port;
    }

    @Test
    void shouldAddAndFetchStudent() {
        given()
            .contentType(ContentType.JSON)
            .body(Map.of("name", "Max Muster"))
        .when()
            .post("/students")
        .then()
            .statusCode(anyOf(is(200), is(201)));

        given()
        .when()
            .get("/students")
        .then()
            .statusCode(200)
            .body("name", hasItem("Max Muster"));
    }
}
