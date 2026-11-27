package ch.bbw.pr.dame;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;
import java.util.function.BiConsumer;

/**
 * DameProbelm
 *
 * @author Peter Rutschmann
 * @version 07.11.2019
 */
public class DameProblem {
	private static final int FIELD_FREE = 0;
	private static final int FIELD_OCCUPIED = 1;

	private int size;
	private int[][] board;

	public int[][] getBoard() {
		return board;
	}

	public DameProblem(int size) {
		super();
		this.size = size;
		this.board = new int[size][size];
		for (int i = 0; i < size; i++) {
			for (int j = 0; j < size; j++) {
				board[i][j] = FIELD_FREE;
			}
		}
	}

	public boolean setQueen(int row) {
		if (row >= size) {
			return true;
		}
		for (int col = 0; col < size; col++) {
			if (!isValid(row, col)) {
				continue;
			}
			board[row][col] = FIELD_OCCUPIED;
			if (setQueen(row + 1)) {
				return true;
			}
			board[row][col] = FIELD_FREE;
		}
		return false;
	}

	/**
	 * Findet alle Lösungen per Backtracking. Pro vollständigem Brett: kanonischer Schlüssel unter
	 * den 8 Symmetrien des Quadrats (D₄: Drehungen + horizontal gespiegelte Varianten). Nur wenn
	 * der Schlüssel neu ist, wird {@code onUnique} mit einer Brettkopie und der Zeit seit dem
	 * letzten Callback (Millisekunden) aufgerufen.
	 */
	public void enumerateDistinctUnderSquareSymmetry(BiConsumer<int[][], Double> onUnique) {
		Set<String> seenCanon = new HashSet<>();
		long[] lastNanos = { System.nanoTime() };
		dfsEnumerateDistinct(0, seenCanon, lastNanos, onUnique);
	}

	private void dfsEnumerateDistinct(int row, Set<String> seenCanon, long[] lastNanos,
			BiConsumer<int[][], Double> onUnique) {
		if (row == size) {
			int[] cols = columnsFromBoard();
			String key = canonicalKeyUnderD4(cols, size);
			if (seenCanon.add(key)) {
				double ms = (System.nanoTime() - lastNanos[0]) / 1_000_000.0;
				lastNanos[0] = System.nanoTime();
				onUnique.accept(copyBoard(), ms);
			}
			return;
		}
		for (int col = 0; col < size; col++) {
			if (!isValid(row, col)) {
				continue;
			}
			board[row][col] = FIELD_OCCUPIED;
			dfsEnumerateDistinct(row + 1, seenCanon, lastNanos, onUnique);
			board[row][col] = FIELD_FREE;
		}
	}

	private int[] columnsFromBoard() {
		int[] cols = new int[size];
		for (int r = 0; r < size; r++) {
			for (int c = 0; c < size; c++) {
				if (board[r][c] == FIELD_OCCUPIED) {
					cols[r] = c;
					break;
				}
			}
		}
		return cols;
	}

	private int[][] copyBoard() {
		int[][] c = new int[size][size];
		for (int i = 0; i < size; i++) {
			System.arraycopy(board[i], 0, c[i], 0, size);
		}
		return c;
	}

	/** Lexikographisch kleinste Spaltenfolge unter den 8 Symmetrien (Identität, 3×90°, Spiegel + 3×90°). */
	private static String canonicalKeyUnderD4(int[] cols, int n) {
		int[][] b = new int[n][n];
		for (int r = 0; r < n; r++) {
			b[r][cols[r]] = 1;
		}
		String best = null;
		int[][] cur = b;
		int[][] flipped = mirrorHorizontal(b, n);
		for (int i = 0; i < 4; i++) {
			String k1 = Arrays.toString(boardToPos(cur, n));
			String k2 = Arrays.toString(boardToPos(flipped, n));
			if (best == null || k1.compareTo(best) < 0) {
				best = k1;
			}
			if (best == null || k2.compareTo(best) < 0) {
				best = k2;
			}
			cur = rotate90Cw(cur, n);
			flipped = rotate90Cw(flipped, n);
		}
		return best;
	}

	private static int[] boardToPos(int[][] b, int n) {
		int[] p = new int[n];
		for (int r = 0; r < n; r++) {
			for (int c = 0; c < n; c++) {
				if (b[r][c] != 0) {
					p[r] = c;
					break;
				}
			}
		}
		return p;
	}

	private static int[][] rotate90Cw(int[][] b, int n) {
		int[][] t = new int[n][n];
		for (int r = 0; r < n; r++) {
			for (int c = 0; c < n; c++) {
				if (b[r][c] != 0) {
					t[c][n - 1 - r] = 1;
				}
			}
		}
		return t;
	}

	private static int[][] mirrorHorizontal(int[][] b, int n) {
		int[][] t = new int[n][n];
		for (int r = 0; r < n; r++) {
			for (int c = 0; c < n; c++) {
				if (b[r][c] != 0) {
					t[r][n - 1 - c] = 1;
				}
			}
		}
		return t;
	}

	private boolean isValid(int row, int col) {
		for (int i = row - 1; i >= 0; i--) {
			if (board[i][col] == FIELD_OCCUPIED) {
				return false;
			}
		}
		for (int i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
			if (board[i][j] == FIELD_OCCUPIED) {
				return false;
			}
		}
		for (int i = row - 1, j = col + 1; i >= 0 && j < size; i--, j++) {
			if (board[i][j] == FIELD_OCCUPIED) {
				return false;
			}
		}
		return true;
	}
}
