package ch.bbw.pr.dame;

import java.io.FileDescriptor;
import java.io.FileOutputStream;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Dame Application
 *
 * @author Peter Rutschmann
 * @version 07.11.2019
 */
public class Application {

	private static final String RST = "\u001B[0m";
	/** Fett für die Dame (einzeichenbreit, kein Emoji — vermeidet Raster-Zerrissenheit) */
	private static final String BOLD = "\u001B[1m";
	private static final String NO_BOLD = "\u001B[22m";
	/** Helles Feld (256-Farben-Terminal) */
	private static final String BG_LIGHT = "\u001B[48;5;223m";
	/** Dunkles Feld */
	private static final String BG_DARK = "\u001B[48;5;94m";
	/** Unicode U+265B — schwarze Schachdame */
	private static final String QUEEN = "\u265B";

	/**
	 * Stdout explizit UTF-8 — passt zu Windows-Konsole nach {@code chcp 65001} (siehe run.bat).
	 */
	public static void main(String[] args) {
		System.setOut(new PrintStream(new FileOutputStream(FileDescriptor.out), true, StandardCharsets.UTF_8));

		int size = 8;
		DameProblem solver = new DameProblem(size);

		System.out.println("Damen-Problem — fundamental verschiedene Lösungen (D₄: Drehung/Spiegelung)");
		System.out.println("Brett " + size + "x" + size + " — Zeit je Zeile: ms seit der vorherigen Ausgabe");
		System.out.println();

		AtomicInteger index = new AtomicInteger(0);
		solver.enumerateDistinctUnderSquareSymmetry((board, msSincePrev) -> {
			int n = index.incrementAndGet();
			System.out.println("——— Lösung " + n + " — " + String.format(Locale.ROOT, "%.3f", msSincePrev) + " ms ———");
			printBoard(board, size);
			System.out.println();
		});

		System.out.println("Ende der Suche: " + index.get()
				+ " fundamental verschiedene Lösung(en) in diesem Lauf (keine Duplikate, keine symmetrischen Wiederholungen).");
	}

	private static void printBoard(int[][] board, int size) {
		printFileLabels(size);

		for (int i = 0; i < size; i++) {
			System.out.print(rowGutter(i + 1));
			for (int j = 0; j < size; j++) {
				boolean light = (i + j) % 2 == 0;
				if (board[i][j] == 1) {
					String bg = light ? BG_LIGHT : BG_DARK;
					String cell = " " + BOLD + QUEEN + NO_BOLD + " ";
					System.out.print(bg + cell + RST);
				} else {
					System.out.print(emptyCell(light));
				}
			}
			System.out.println(rowGutter(i + 1));
		}

		printFileLabels(size);
	}

	/** Eine Spalte = exakt 3 Zeichen, passend zu jeder Brett-Zelle. */
	private static void printFileLabels(int size) {
		System.out.print("   ");
		for (int j = 0; j < size; j++) {
			System.out.print(' ');
			System.out.print((char) ('a' + j));
			System.out.print(' ');
		}
		System.out.println();
	}

	/** Zeilenbeschriftung 1–8, Breite 3 — bündig zum Raster. */
	private static String rowGutter(int row) {
		return String.format(" %d ", row);
	}

	/**
	 * Leeres Feld: nur normale Leerzeichen (ASCII) + Hintergrundfarbe — keine █/UTF-8-Kunst,
	 * damit die Konsole nicht UTF-8-Bytes mit z.B. CP850 verwechselt (ÔÖø/Ôûê).
	 */
	private static String emptyCell(boolean light) {
		String bg = light ? BG_LIGHT : BG_DARK;
		return bg + "   " + RST;
	}
}
