package lab;

import java.util.Map;

import io.javalin.Javalin;
import io.javalin.http.staticfiles.Location;

public class Main {
    public static void main(String[] args) {
        Javalin app = Javalin.create(config -> {
            config.staticFiles.add("/public", Location.CLASSPATH);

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
            config.routes.get("/api/tokens", ctx -> {
    String code = ctx.queryParam("code");
    if (code == null) {
        code = "";
    }
    try {
        ctx.json(Lexer.read(code));
    } catch (IllegalArgumentException e) {
        ctx.status(400).json(Map.of("error", e.getMessage()));
    }
});
config.routes.get("/api/run", ctx -> {
    String code = ctx.queryParam("code");
    if (code == null) {
        code = "";
    }
    try {
        ctx.json(Interpreter.run(code));
    } catch (IllegalArgumentException e) {
        ctx.status(400).json(Map.of("error", e.getMessage()));
    }
});

        });
        app.start(7070);
    }
}