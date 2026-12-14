import itemReducer, {
  addItem,
  updateItemStatus,
  toggleSaveItem,
  fetchItemsFromApi
} from "./itemSlice";

describe("itemSlice reducer", () => {
  test("addItem prepends a new item with default Not Claimed status", () => {
    const initialState = itemReducer(undefined, { type: "@@INIT" });
    const nextState = itemReducer(
      initialState,
      addItem({
        id: 999,
        title: "Blue Umbrella",
        category: "Personal Items",
        location: "Main Gate",
        condition: "Good"
      })
    );

    expect(nextState.items[0].title).toBe("Blue Umbrella");
    expect(nextState.items[0].status).toBe("Not Claimed");
    expect(nextState.items.length).toBe(initialState.items.length + 1);
  });

  test("updateItemStatus updates status of matching item", () => {
    const initialState = itemReducer(undefined, { type: "@@INIT" });
    const targetId = initialState.items[0].id;

    const nextState = itemReducer(
      initialState,
      updateItemStatus({ id: targetId, status: "Claimed" })
    );

    const updated = nextState.items.find((i) => i.id === targetId);
    expect(updated.status).toBe("Claimed");
  });

  test("toggleSaveItem adds and removes item id in savedItemIds", () => {
    const initialState = itemReducer(undefined, { type: "@@INIT" });
    const afterSave = itemReducer(initialState, toggleSaveItem(1));
    expect(afterSave.savedItemIds).toContain(1);

    const afterUnsave = itemReducer(afterSave, toggleSaveItem(1));
    expect(afterUnsave.savedItemIds).not.toContain(1);
  });

  test("handles fetchItemsFromApi pending, fulfilled, and rejected states", () => {
    const initialState = itemReducer(undefined, { type: "@@INIT" });

    const pendingState = itemReducer(initialState, {
      type: fetchItemsFromApi.pending.type
    });
    expect(pendingState.loading).toBe(true);
    expect(pendingState.error).toBeNull();

    const fulfilledState = itemReducer(pendingState, {
      type: fetchItemsFromApi.fulfilled.type,
      payload: [{ id: 101, title: "API Item" }]
    });
    expect(fulfilledState.loading).toBe(false);
    expect(fulfilledState.items).toEqual([{ id: 101, title: "API Item" }]);
    expect(fulfilledState.lastSyncedAt).toBeTruthy();

    const rejectedState = itemReducer(pendingState, {
      type: fetchItemsFromApi.rejected.type,
      payload: "Network failed"
    });
    expect(rejectedState.loading).toBe(false);
    expect(rejectedState.error).toBe("Network failed");
  });
});
