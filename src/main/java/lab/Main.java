package lab;

import java.util.Map;

import io.javalin.Javalin;

public class Main {
    public static void main(String[] args) {
        Javalin app = Javalin.create(config -> {

            config.routes.get("/api/hello", ctx ->
                ctx.json(Map.of("message", "Hello from Java!")));

            config.routes.get("/api/greet", ctx -> {
                String name = ctx.queryParam("name");
                if (name == null || name.isEmpty()) {
                    ctx.status(400).json(Map.of("error", "Missing 'name' query parameter"));
                } else {
                    ctx.json(Map.of("message", "Hello, " + name + "!"));
                }
            });

        });
        app.start(7070);
    }
}