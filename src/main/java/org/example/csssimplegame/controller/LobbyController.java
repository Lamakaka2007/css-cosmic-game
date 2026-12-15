package org.example.csssimplegame.controller;

import org.example.csssimplegame.service.LeaderboardService;
import org.example.csssimplegame.service.RegistrationService;
import org.example.csssimplegame.service.ProgressService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
public class LobbyController {
    private final LeaderboardService leaderboard;
    private final RegistrationService registration;
    private final ProgressService progress;

    public LobbyController(LeaderboardService leaderboard,
                           RegistrationService registration,
                           ProgressService progress) {
        this.leaderboard = leaderboard;
        this.registration = registration;
        this.progress = progress;
    }

    @GetMapping("/")
    public String home(Model model, Authentication authentication) {
        model.addAttribute("leaderboard", leaderboard.topTen());
        boolean signedIn = authentication != null && authentication.isAuthenticated()
                && !(authentication instanceof AnonymousAuthenticationToken);
        model.addAttribute("username", signedIn ? authentication.getName() : null);
        return "home";
    }

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/register")
    public String register() {
        return "register";
    }

    @PostMapping("/register")
    public String createAccount(String username, String password, RedirectAttributes redirect) {
        try {
            registration.register(username, password);
            redirect.addFlashAttribute("registered", true);
            return "redirect:/login";
        } catch (IllegalArgumentException exception) {
            redirect.addFlashAttribute("registrationError", exception.getMessage());
            redirect.addFlashAttribute("submittedUsername", username);
            return "redirect:/register";
        }
    }

    @GetMapping("/api/progress")
    @ResponseBody
    public CompletedLevelsResponse getProgress(Authentication authentication) {
        return new CompletedLevelsResponse(progress.completedLevelNumbers(authentication.getName()));
    }

    @PostMapping("/api/progress/completion")
    @ResponseBody
    public ResponseEntity<CompletionResponse> completeLevel(
            @RequestBody CompletionRequest request, Authentication authentication) {
        try {
            int stars = progress.recordCompletion(authentication.getName(),
                    request.levelNumber(), request.attempts());
            return ResponseEntity.ok(new CompletionResponse(stars));
        } catch (IllegalArgumentException exception) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new CompletionResponse(0));
        }
    }

    public record CompletedLevelsResponse(java.util.List<Integer> completedLevels) {
    }

    public record CompletionRequest(int levelNumber, int attempts) {
    }

    public record CompletionResponse(int stars) {
    }
}
