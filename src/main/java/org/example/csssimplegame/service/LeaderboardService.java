package org.example.csssimplegame.service;

import org.example.csssimplegame.repository.LevelCompletionRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.IntStream;

@Service
public class LeaderboardService {
    private final LevelCompletionRepository completions;

    public LeaderboardService(LevelCompletionRepository completions) {
        this.completions = completions;
    }

    public List<LeaderboardRow> topTen() {
        var entries = completions.findLeaderboard(PageRequest.of(0, 10));
        return IntStream.range(0, entries.size())
                .mapToObj(index -> {
                    var entry = entries.get(index);
                    return new LeaderboardRow(index + 1, entry.getUsername(),
                            entry.getStars(), entry.getCompletedLevels());
                })
                .toList();
    }

    public record LeaderboardRow(int rank, String username, long stars, long completedLevels) {
    }
}
