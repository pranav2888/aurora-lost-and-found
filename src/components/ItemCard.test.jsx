import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import itemReducer from "../redux/itemSlice";
import claimsReducer from "../redux/claimsSlice";
import { ToastProvider } from "../context/ToastContext";
import ItemCard from "./ItemCard";

function renderCard(item) {
  const store = configureStore({
    reducer: {
      items: itemReducer,
      claims: claimsReducer
    }
  });

  return {
    store,
    ...render(
      <Provider store={store}>
        <ToastProvider>
          <MemoryRouter>
            <ItemCard item={item} />
          </MemoryRouter>
        </ToastProvider>
      </Provider>
    )
  };
}

describe("ItemCard component", () => {
  const sampleItem = {
    id: 1,
    title: "Black Leather Wallet",
    category: "Personal Items",
    location: "Library, 2nd Floor",
    date: "2026-08-10",
    condition: "Good",
    status: "Not Claimed",
    image: "https://images.unsplash.com/photo-1612023395494-1c4050b68647?auto=format&fit=crop&w=600&q=80"
  };

  test("renders item details and Claim Item button", () => {
    renderCard(sampleItem);

    expect(screen.getByText("Black Leather Wallet")).toBeInTheDocument();
    expect(screen.getByText("Personal Items")).toBeInTheDocument();
    expect(screen.getByText(/Library, 2nd Floor/)).toBeInTheDocument();
    expect(screen.getByText("Claim Item")).toBeInTheDocument();
  });

  test("toggles bookmark state in Redux store when save button is clicked", () => {
    const { store } = renderCard(sampleItem);

    const saveBtn = screen.getByRole("button", { name: "Save item" });
    expect(saveBtn).toHaveTextContent("♡");

    fireEvent.click(saveBtn);
    expect(store.getState().items.savedItemIds).toContain(1);
    expect(screen.getByRole("button", { name: "Save item" })).toHaveTextContent("♥");
  });

  test("renders Resolved label when item status is Returned", () => {
    renderCard({ ...sampleItem, status: "Returned" });

    expect(screen.getByText("RETURNED")).toBeInTheDocument();
    expect(screen.getByText("Resolved")).toBeInTheDocument();
    expect(screen.queryByText("Claim Item")).not.toBeInTheDocument();
  });
});
