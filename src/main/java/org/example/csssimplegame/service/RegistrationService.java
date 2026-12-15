package org.example.csssimplegame.service;

import org.example.csssimplegame.model.PlayerAccount;
import org.example.csssimplegame.repository.PlayerAccountRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
public class RegistrationService {
    private final PlayerAccountRepository accounts;
    private final PasswordEncoder passwordEncoder;

    public RegistrationService(PlayerAccountRepository accounts, PasswordEncoder passwordEncoder) {
        this.accounts = accounts;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public void register(String submittedUsername, String password) {
        String username = submittedUsername == null ? "" : submittedUsername.trim().toLowerCase(Locale.ROOT);

        if (!username.matches("[a-z0-9_]{3,20}")) {
            throw new IllegalArgumentException("Use 3–20 characters: English letters, numbers, or underscores.");
        }
        if (password == null || password.length() < 8 || password.length() > 72) {
            throw new IllegalArgumentException("Password must be 8–72 characters long.");
        }
        if (accounts.existsByUsernameIgnoreCase(username)) {
            throw new IllegalArgumentException("That username is already taken.");
        }

        accounts.save(new PlayerAccount(username, passwordEncoder.encode(password)));
    }
}
