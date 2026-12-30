package lab;

public record Token(Type type, String text) {
    public enum Type { WORD, NUMBER, STRING, SYMBOL }
}
