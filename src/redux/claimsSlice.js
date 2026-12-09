import { createSlice } from "@reduxjs/toolkit";
import claimsData from "../data/claimsData";

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (e) {
    return fallback;
  }
}

const initialClaims = readStorage("auroraClaims", claimsData);

const claimsSlice = createSlice({
  name: "claims",
  initialState: {
    claims: initialClaims,
    loading: false,
    error: null
  },
  reducers: {
    addClaim(state, action) {
      const newClaim = {
        ...action.payload,
        claimId: action.payload.claimId || Date.now(),
        submittedDate: action.payload.submittedDate || new Date().toISOString().slice(0, 10),
        status: action.payload.status || "Under Verification"
      };
      state.claims.unshift(newClaim);
    },
    updateClaim(state, action) {
      const { claimId, updates } = action.payload;
      const index = state.claims.findIndex((claim) => claim.claimId === claimId);
      if (index !== -1) {
        state.claims[index] = { ...state.claims[index], ...updates };
      }
    },
    updateClaimStatus(state, action) {
      const { claimId, status } = action.payload;
      const index = state.claims.findIndex((claim) => claim.claimId === claimId);
      if (index !== -1) {
        state.claims[index].status = status;
      }
    },
    changeClaimOwnerEmail(state, action) {
      const { oldEmail, newEmail } = action.payload;
      state.claims.forEach((claim) => {
        if (claim.email === oldEmail) {
          claim.email = newEmail;
        }
      });
    },
    setClaimsLoading(state, action) {
      state.loading = action.payload;
    },
    setClaimsError(state, action) {
      state.error = action.payload;
    }
  }
});

export const {
  addClaim,
  updateClaim,
  updateClaimStatus,
  changeClaimOwnerEmail,
  setClaimsLoading,
  setClaimsError
} = claimsSlice.actions;

export default claimsSlice.reducer;