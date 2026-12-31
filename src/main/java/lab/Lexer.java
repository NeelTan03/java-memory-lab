package lab;

import java.util.ArrayList;
import java.util.List;

public class Lexer {

    public static List<Token> read(String code) {
        List<Token> tokens = new ArrayList<>();
        int i = 0;

        while (i < code.length()) {
            char c = code.charAt(i);
            int start = i;

            if (Character.isWhitespace(c)) {
                i++;                                    

            } else if (Character.isLetter(c)) {         
                while (i < code.length() && Character.isLetterOrDigit(code.charAt(i))) {
                    i++;
                }
                tokens.add(new Token(Token.Type.WORD, code.substring(start, i)));

            
            } else if (Character.isDigit(c)) {
                    while (i < code.length() && (Character.isDigit(code.charAt(i)) || code.charAt(i) == '.')) {
                    i++;
                }
                tokens.add(new Token(Token.Type.NUMBER, code.substring(start, i)));

            } else if (c == '"') {                      
                int end = code.indexOf('"', i + 1);
                if (end == -1) {
                    throw new IllegalArgumentException("This text is missing its closing \"");
                }
                tokens.add(new Token(Token.Type.STRING, code.substring(i + 1, end)));
                i = end + 1;

            } else if ("=;.()".indexOf(c) != -1) {      
                tokens.add(new Token(Token.Type.SYMBOL, String.valueOf(c)));
                i++;

            } else {
                throw new IllegalArgumentException("I don't understand: " + c);
            }
        }
        return tokens;
    }
}