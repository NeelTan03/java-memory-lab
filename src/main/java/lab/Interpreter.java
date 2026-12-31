package lab;

import java.util.ArrayList;
import java.util.List;

import lab.Memory.Variable;

public class Interpreter {
    private final Memory memory = new Memory();

    
    public static Memory run(String code) {
        Interpreter interpreter = new Interpreter();
        List<Token> line = new ArrayList<>();
        for (Token token : Lexer.read(code)) {
            if (token.text().equals(";") && token.type() == Token.Type.SYMBOL) {
                interpreter.runLine(line);
                line = new ArrayList<>();
            } else {
                line.add(token);
            }
        }
        if (!line.isEmpty()) {
            throw new IllegalArgumentException("Java lines end with a semicolon ;");
        }
        return interpreter.memory;
    }

    private void runLine(List<Token> line) {
        String shape = shapeOf(line);

        if (shape.startsWith("WORD WORD = ")) {             
            String type = line.get(0).text();
            String name = line.get(1).text();
            if (!List.of("int", "double", "String", "Dog").contains(type)) {
                throw new IllegalArgumentException("I only know int, double, String and Dog, not " + type);
            }
            if (memory.variables.containsKey(name)) {
                throw new IllegalArgumentException(name + " already exists. Click Undo to remove your last line, or Reset to start again.");
            }
            memory.variables.put(name, valueOf(type, line.subList(3, line.size())));

        } else if (shape.startsWith("WORD = ")) {           
            String name = line.get(0).text();
            String type = find(name).type();
            memory.variables.put(name, valueOf(type, line.subList(2, line.size())));

        } else if (shape.equals("WORD . WORD = STRING ")) {  
            Variable variable = find(line.get(0).text());
            if (!variable.type().equals("Dog") || !line.get(2).text().equals("name")) {
                throw new IllegalArgumentException("Only a Dog has a name you can change");
            }
            if (variable.pointsTo() == null) {
                throw new IllegalArgumentException("NullPointerException: " + line.get(0).text() + " points to nothing");
            }
            String newName = line.get(4).text();
            memory.dogs.put(variable.pointsTo(), newName);   

        } else {
            throw new IllegalArgumentException("I can't work out what that line means");
        }
    }

    
    private Variable valueOf(String type, List<Token> right) {
        String shape = shapeOf(right);

                if (type.equals("int") && shape.equals("NUMBER ") && !right.get(0).text().contains(".")) {
            return new Variable(type, right.get(0).text(), null);
        }
        if (type.equals("double") && shape.equals("NUMBER ")) {
            double number = Double.parseDouble(right.get(0).text());
            return new Variable(type, String.valueOf(number), null);
        }
        if (type.equals("String") && shape.equals("STRING ")) {
            return new Variable(type, right.get(0).text(), null);
        }
        if (type.equals("Dog") && shape.equals("WORD WORD ( STRING ) ")
                && right.get(0).text().equals("new") && right.get(1).text().equals("Dog")) {
            String id = "dog" + (memory.dogs.size() + 1);
            memory.dogs.put(id, right.get(3).text());        
            return new Variable(type, null, id);             
        }
        if (type.equals("Dog") && shape.equals("WORD ") && right.get(0).text().equals("null")) {
            return new Variable(type, null, null);           
        }
        if (shape.equals("WORD ")) {                        
            Variable other = find(right.get(0).text());
            if (!other.type().equals(type)) {
                throw new IllegalArgumentException(right.get(0).text() + " is not a " + type);
            }
            return new Variable(type, other.value(), other.pointsTo());  
        }
        throw new IllegalArgumentException("That doesn't fit in a " + type);
    }

    private Variable find(String name) {
        Variable variable = memory.variables.get(name);
        if (variable == null) {
            throw new IllegalArgumentException("Variable " + name + " not found in memory.");
        } else {
            return variable;
        }
    }

    
    private static String shapeOf(List<Token> tokens) {
        String shape = "";
        for (Token token : tokens) {
            shape += (token.type() == Token.Type.SYMBOL ? token.text() : token.type()) + " ";
        }
        return shape;
    }
}