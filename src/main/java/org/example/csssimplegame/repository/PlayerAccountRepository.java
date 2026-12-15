package org.example.csssimplegame.repository;

import org.example.csssimplegame.model.PlayerAccount;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PlayerAccountRepository extends JpaRepository<PlayerAccount, Long> {
    Optional<PlayerAccount> findByUsernameIgnoreCase(String username);

    boolean existsByUsernameIgnoreCase(String username);
}
