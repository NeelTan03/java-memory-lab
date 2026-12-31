package lab;

import java.util.Map;

import io.javalin.Javalin;
import io.javalin.http.staticfiles.Location;

public class Main {
    public static void main(String[] args) {
        Javalin app = Javalin.create(config -> {
            config.staticFiles.add("/public", Location.CLASSPATH);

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