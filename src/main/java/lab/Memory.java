package lab;
import java.util.LinkedHashMap;
import java.util.Map;

public class Memory {
    public  record Variable (String type, String value, String pointsTo){}
        public final Map<String, Variable> variables = new LinkedHashMap<>();
        public final Map<String, String> dogs = new LinkedHashMap<>();

    
}