package org.example.csssimplegame.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

import java.time.Instant;

@Entity
@Table(name = "level_completions", uniqueConstraints =
        @UniqueConstraint(columnNames = {"player_id", "level_number"}))
public class LevelCompletion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "player_id", nullable = false)
    private PlayerAccount player;

    @Column(name = "level_number", nullable = false)
    private int levelNumber;

    @Column(nullable = false)
    private int stars;

    @Column(nullable = false)
    private int attempts;

    @Column(name = "completed_at", nullable = false)
    private Instant completedAt = Instant.now();

    protected LevelCompletion() {
    }

    public LevelCompletion(PlayerAccount player, int levelNumber, int stars, int attempts) {
        this.player = player;
        this.levelNumber = levelNumber;
        this.stars = stars;
        this.attempts = attempts;
    }

    public PlayerAccount getPlayer() {
        return player;
    }

    public int getLevelNumber() {
        return levelNumber;
    }

    public int getStars() {
        return stars;
    }

    public void setStars(int stars) {
        this.stars = stars;
    }

    public int getAttempts() {
        return attempts;
    }

    public void setAttempts(int attempts) {
        this.attempts = attempts;
    }

    public Instant getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(Instant completedAt) {
        this.completedAt = completedAt;
    }
}
