package org.example.csssimplegame.repository;

import org.example.csssimplegame.model.LevelCompletion;
import org.example.csssimplegame.model.PlayerAccount;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface LevelCompletionRepository extends JpaRepository<LevelCompletion, Long> {
    Optional<LevelCompletion> findByPlayerAndLevelNumber(PlayerAccount player, int levelNumber);

    List<LevelCompletion> findAllByPlayerUsernameIgnoreCase(String username);

    @Query("""
            select c.player.username as username,
                   sum(c.stars) as stars,
                   count(c.id) as completedLevels
            from LevelCompletion c
            group by c.player.id, c.player.username
            order by sum(c.stars) desc, count(c.id) desc, c.player.username asc
            """)
    List<LeaderboardProjection> findLeaderboard(Pageable pageable);

    interface LeaderboardProjection {
        String getUsername();

        Long getStars();

        Long getCompletedLevels();
    }
}
