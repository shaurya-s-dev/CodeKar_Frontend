package com.codekar.backend.config;

import com.codekar.backend.repository.ProblemRepository;
import com.codekar.backend.entity.ProblemEntity;
import com.codekar.backend.enums.Difficulty;
import org.springframework.context.annotation.*;
import org.springframework.boot.CommandLineRunner;

// Only the disposable H2 profile loads example rows. Normal deployments use the existing catalog.
@Configuration
@Profile("local")
public class PracticeFixtures {
    @Bean
    CommandLineRunner examples(ProblemRepository problems) {
        return args -> {
            if(problems.count()!=0) return;
            add(problems, "Two Sum", Difficulty.EASY, "Given an integer array and a target, return the zero-based indices of two distinct entries that sum to the target. There is exactly one solution.\n\nExample\n[2, 7, 11, 15], target 9\nOutput: [0, 1]");
            add(problems, "Mirror Check", Difficulty.EASY, "Return true if a nonempty lowercase word reads the same in both directions.\n\nExample\nlevel → true\ncode → false");
            add(problems, "Coin Change", Difficulty.MEDIUM, "Find the fewest coins needed to reach an amount using positive denominations. Reuse is allowed. Return -1 if impossible.\n\nExample\n[1, 2, 5], amount 11 → 3");
            add(problems, "Path Exists", Difficulty.MEDIUM, "Given n vertices numbered from 0 and undirected edge pairs, return whether start can reach end. A vertex can reach itself.");
            add(problems, "Tree Depth", Difficulty.EASY, "Return the maximum number of nodes along a root-to-leaf path. A tree is null or [value, left, right]. Missing children are empty.");
            add(problems, "Minimum Window", Difficulty.HARD, "Return the shortest substring containing every character of a second string, including repeats. Choose the earliest match on ties or an empty string if no match exists.\n\nExample\nADOBECODEBANC, ABC → BANC");
        };
    }

    private void add(ProblemRepository repository, String title, Difficulty difficulty, String statement) {
        ProblemEntity p = new ProblemEntity();
        p.setTitle(title);
        p.setSlug(title.toLowerCase(java.util.Locale.ROOT).replace(' ', '-'));
        p.setStatement(statement);
        p.setDifficulty(difficulty);
        p.setTimeLimitMs(1000);
        p.setMemoryLimitMb(128);
        repository.save(p);
    }
}
