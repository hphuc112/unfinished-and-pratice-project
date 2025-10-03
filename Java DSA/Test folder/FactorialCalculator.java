public class FactorialCalculator {
    public static int factorial(int n) {
        if (n < 0) {
        throw new IllegalArgumentException("Factorial is not defined for negative numbers.");
        } else if (n == 0) {
        return 1;
        } else {
        return n * factorial(n - 1);
        }
    }
}
