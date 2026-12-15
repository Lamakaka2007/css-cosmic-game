package org.example.csssimplegame.service;

import org.example.csssimplegame.model.LevelCompletion;
import org.example.csssimplegame.repository.LevelCompletionRepository;
import org.example.csssimplegame.repository.PlayerAccountRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class ProgressService {
    private final PlayerAccountRepository accounts;
    private final LevelCompletionRepository completions;

    public ProgressService(PlayerAccountRepository accounts, LevelCompletionRepository completions) {
        this.accounts = accounts;
        this.completions = completions;
    }

    @Transactional(readOnly = true)
    public List<Integer> completedLevelNumbers(String username) {
        return completions.findAllByPlayerUsernameIgnoreCase(username).stream()
                .map(LevelCompletion::getLevelNumber)
                .sorted()
                .toList();
    }

    @Transactional
    public int recordCompletion(String username, int levelNumber, int attempts) {
        if (levelNumber < 1 || levelNumber > 20) {
            throw new IllegalArgumentException("Level must be between 1 and 20.");
        }
        if (attempts < 1 || attempts > 1000) {
            throw new IllegalArgumentException("Attempts must be between 1 and 1000.");
        }

        int stars = attempts == 1 ? 3 : attempts <= 3 ? 2 : 1;
        var player = accounts.findByUsernameIgnoreCase(username)
                .orElseThrow(() -> new IllegalArgumentException("Player account not found."));
        var completion = completions.findByPlayerAndLevelNumber(player, levelNumber)
                .orElseGet(() -> new LevelCompletion(player, levelNumber, 0, attempts));

        if (stars > completion.getStars()) {
            completion.setStars(stars);
            completion.setAttempts(attempts);
        }
        completion.setCompletedAt(Instant.now());
        completions.save(completion);
        return completion.getStars();
    }
}
