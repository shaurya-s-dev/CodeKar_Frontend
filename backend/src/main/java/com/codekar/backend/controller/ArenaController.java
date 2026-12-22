package com.codekar.backend.controller;

import com.codekar.backend.dto.submission.CreateSubmissionDTO;
import com.codekar.backend.enums.Language;
import com.codekar.backend.enums.Verdict;
import com.codekar.backend.service.SubmissionService;
import jakarta.annotation.PreDestroy;
import org.springframework.context.annotation.Profile;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.ObjectMapper;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.security.Principal;
import java.util.Map;
import java.util.concurrent.*;

@RestController
@Profile("local")
public class ArenaController {
    private final SubmissionService submissions;
    private final ObjectMapper json = new ObjectMapper();
    private final Process worker;
    private final BufferedReader replies;
    private final BufferedWriter requests;
    private final ExecutorService reader = Executors.newVirtualThreadPerTaskExecutor();

    public ArenaController(SubmissionService submissions, @org.springframework.beans.factory.annotation.Value("${codekar.persist:false}") boolean persist) throws IOException {
        this.submissions = submissions;
        var builder = new ProcessBuilder("node", "../frontend/arena/worker.mjs")
                .redirectError(ProcessBuilder.Redirect.INHERIT);
        if (persist) builder.environment().put("CODEKAR_PERSIST","1");
        worker = builder.start();
        replies = worker.inputReader(StandardCharsets.UTF_8);
        requests = worker.outputWriter(StandardCharsets.UTF_8);
    }

    @PreDestroy
    void close() {
        worker.destroyForcibly();
        reader.shutdownNow();
    }

    // One command and response at a time so competing submissions have a definite order.
    private synchronized Map<?,?> execute(String id, Map<String,Object> payload) throws Exception {
        if (!worker.isAlive()) throw new IOException("Arena offline");
        requests.write(json.writeValueAsString(Map.of("id",id,"payload",payload)));
        requests.newLine();
        requests.flush();
        try {
            String reply = reader.submit(replies::readLine).get(5, TimeUnit.SECONDS);
            return json.readValue(reply,Map.class);
        } catch (Exception failure) {
            close();
            throw failure;
        }
    }

    // Compile outside the match lock so polling and opponent chat can continue.
    private final Semaphore slots = new Semaphore(2);
    private Map<?,?> judge(Map<String,Object> input) throws Exception {
        if (!slots.tryAcquire()) throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS);
        try {
            var process = new ProcessBuilder("node", "../frontend/arena/grade.mjs")
                    .redirectError(ProcessBuilder.Redirect.INHERIT).start();
            try {
                try (var stream = process.getOutputStream()) {
                    stream.write(json.writeValueAsBytes(input));
                }
                if (!process.waitFor(25, TimeUnit.SECONDS) || process.exitValue()!=0)
                    throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE);
                return json.readValue(process.getInputStream(), Map.class);
            } finally {
                process.destroyForcibly();
            }
        } finally {
            slots.release();
        }
    }

    @PostMapping("/api/arena")
    public Map<?,?> action(Principal principal, @RequestHeader(value="X-Demo",required=false) String demo,
                           @RequestBody Map<String,Object> payload) throws Exception {
        if(principal == null && (demo == null || !demo.matches("[a-f0-9-]{36}")))
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        String id = principal == null ? "demo:"+demo : "user:"+principal.getName();
        payload.remove("grade");
        Language language = Language.JS;
        if ("attempt".equals(payload.get("action"))) {
            if (!(payload.get("code") instanceof String code) || code.isBlank() || code.length()>50000)
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
            try { language = Language.valueOf(String.valueOf(payload.getOrDefault("language","JS"))); }
            catch (IllegalArgumentException e) { throw new ResponseStatusException(HttpStatus.BAD_REQUEST); }
            if(language!=Language.JS) payload.put("grade",judge(payload));
        }
        var result = execute(id,payload);
        if(principal != null && "attempt".equals(payload.get("action")) && result.containsKey("verdict")){
            var dto = CreateSubmissionDTO.builder().language(language).code((String)payload.get("code")).build();
            submissions.store(dto,(String)payload.get("slug"),Verdict.valueOf((String)result.get("verdict")));
        }
        return result;
    }
}
