package org.example.csssimplegame;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.security.core.Authentication;
import org.springframework.security.authentication.AnonymousAuthenticationToken;

@Controller
public class HomeController {

    @GetMapping("/game")
    public String game(Model model, Authentication authentication) {
        model.addAttribute("levelTitle", "Level 1: Jerry's Great Escape");
        model.addAttribute(
                "instruction",
                "Move the ship to the red target at column 5, row 5."
        );
        model.addAttribute("targetColumn", 5);
        model.addAttribute("targetRow", 5);
        model.addAttribute("isAuthenticated", isSignedIn(authentication));
        model.addAttribute("playerKey", isSignedIn(authentication) ? authentication.getName().toLowerCase() : "guest");
        model.addAttribute(
                "starterCode",
                ".ship {\n    grid-column: 1;\n    grid-row: 1;\n}"
        );

        return "index";
    }

    private boolean isSignedIn(Authentication authentication) {
        return authentication != null && authentication.isAuthenticated()
                && !(authentication instanceof AnonymousAuthenticationToken);
    }
}
