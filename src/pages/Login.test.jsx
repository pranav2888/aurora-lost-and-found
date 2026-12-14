import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import store from "../redux/store";
import { UserProvider } from "../context/UserContext";
import { ToastProvider } from "../context/ToastContext";
import Login from "./Login";

function renderLogin() {
  return render(
    <Provider store={store}>
      <ToastProvider>
        <UserProvider>
          <MemoryRouter>
            <Login />
          </MemoryRouter>
        </UserProvider>
      </ToastProvider>
    </Provider>
  );
}

describe("Login form validation", () => {
  test("shows validation message when submitted with empty fields", () => {
    renderLogin();

    fireEvent.click(screen.getByRole("button", { name: "Sign In" }));
    expect(
      screen.getByText(/Please enter both email address and password/i)
    ).toBeInTheDocument();
  });

  test("toggles password visibility when eye button is clicked", () => {
    renderLogin();

    const passwordInput = screen.getByLabelText("Password");
    expect(passwordInput).toHaveAttribute("type", "password");

    const toggleBtn = screen.getByRole("button", { name: "Show password" });
    fireEvent.click(toggleBtn);
    expect(passwordInput).toHaveAttribute("type", "text");
  });
});
