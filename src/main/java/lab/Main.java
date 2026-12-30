package lab;

import java.util.Map;

import io.javalin.Javalin;

public class Main {
    public static void main(String[] args) {
        Javalin app = Javalin.create(config -> {
            config.routes.get("/api/hello", ctx ->
                ctx.json(Map.of("message", "Hello from Java!")));

            // Your /api/greet route goes here
            config.routes.get("/api/greet", ctx ->
                ctx.json(Map.of("message", "Greetings from Java!"))

            );
        });
        app.start(7070);
    }
}