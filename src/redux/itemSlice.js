import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import itemsData from "../data/itemsData";

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (e) {
    return fallback;
  }
}

function readItemsStorage() {
  try {
    const saved = localStorage.getItem("auroraItems");
    if (!saved) return itemsData;
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return itemsData;
    const seedById = new Map(itemsData.map((item) => [item.id, item]));
    return parsed.map((item) => {
      const seed = seedById.get(item.id);
      if (seed && typeof item.image === "string" && item.image.startsWith("https://images.unsplash.com/")) {
        return { ...item, image: seed.image };
      }
      return item;
    });
  } catch (e) {
    return itemsData;
  }
}

export const fetchItemsSimulated = createAsyncThunk(
  "items/fetchItemsSimulated",
  async (_, { rejectWithValue }) => {
    try {

      await new Promise((resolve) => setTimeout(resolve, 250));
      return readItemsStorage();
    } catch (err) {
      return rejectWithValue("Failed to fetch campus items.");
    }
  }
);

const initialItems = readItemsStorage();
const initialSaved = readStorage("auroraSavedItems", []);

const itemSlice = createSlice({
  name: "items",
  initialState: {
    items: initialItems,
    savedItemIds: initialSaved,
    loading: false,
    error: null,
    searchQuery: "",
    selectedCategory: "All",
    selectedStatus: "All",
    selectedLocation: "All",
    sortBy: "newest"
  },
  reducers: {
    addItem(state, action) {
      const newItem = {
        ...action.payload,
        id: action.payload.id || Date.now(),
        status: action.payload.status || "Not Claimed",
        date: action.payload.date || new Date().toISOString().slice(0, 10),
        createdBy: action.payload.createdBy || ""
      };
      state.items.unshift(newItem);
    },
    updateItem(state, action) {
      const index = state.items.findIndex((item) => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload.updates };
      }
    },
    updateItemStatus(state, action) {
      const { id, status } = action.payload;
      const index = state.items.findIndex((item) => item.id === id);
      if (index !== -1) {
        state.items[index].status = status;
      }
    },
    toggleSaveItem(state, action) {
      const itemId = action.payload;
      const index = state.savedItemIds.indexOf(itemId);
      if (index === -1) {
        state.savedItemIds.push(itemId);
      } else {
        state.savedItemIds.splice(index, 1);
      }
    },
    changeItemOwnerEmail(state, action) {
      const { oldEmail, newEmail } = action.payload;
      state.items.forEach((item) => {
        if (item.createdBy === oldEmail) {
          item.createdBy = newEmail;
        }
      });
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
    },
    setSelectedStatus(state, action) {
      state.selectedStatus = action.payload;
    },
    setSelectedLocation(state, action) {
      state.selectedLocation = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    resetFilters(state) {
      state.searchQuery = "";
      state.selectedCategory = "All";
      state.selectedStatus = "All";
      state.selectedLocation = "All";
      state.sortBy = "newest";
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItemsSimulated.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItemsSimulated.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchItemsSimulated.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load items.";
      });
  }
});

export const {
  addItem,
  updateItem,
  updateItemStatus,
  toggleSaveItem,
  changeItemOwnerEmail,
  setSearchQuery,
  setSelectedCategory,
  setSelectedStatus,
  setSelectedLocation,
  setSortBy,
  resetFilters,
  setLoading,
  setError
} = itemSlice.actions;

export default itemSlice.reducer;