import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { afterEach, describe, test, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Hero from "../LandingPage/Home/Hero.jsx";
import NotFound from "../LandingPage/NotFound.jsx";

afterEach(() => {
    cleanup();
});

describe("Hero component", () => {
    test("renders hero image", () => {
        render(
            <MemoryRouter>
                <Hero />
            </MemoryRouter>
        );
        const heroImage = screen.getByAltText("Hero Image");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src", "/media/homeHero.png");
    });

    test("renders signUp Button", () => {
        render(
            <MemoryRouter>
                <Hero />
            </MemoryRouter>
        );
        const signUpButton = screen.getByRole("button", { name: /Signup Now/i });
        expect(signUpButton).toBeInTheDocument();
        expect(signUpButton).toHaveClass("btn-primary");
    });
});

describe("NotFound component", () => {
    test("renders 404 message", () => {
        render(
            <MemoryRouter>
                <NotFound />
            </MemoryRouter>
        );
        expect(screen.getByText(/404/i)).toBeInTheDocument();
    });
});
