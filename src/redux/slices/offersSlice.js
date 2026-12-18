import { createSelector, createSlice } from "@reduxjs/toolkit";

export const initialOffersState = {
  offers: [],
};

const generateOfferId = () => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `offer-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
};

const offersSlice = createSlice({
  name: "offers",
  initialState: initialOffersState,
  reducers: {
    submitOffer: (state, action) => {
      const payload = action.payload || {};
      const requestType = payload.requestType || "Purchase Offer";
      const parsedAmount =
        requestType === "Purchase Offer" ? Number(payload.offerAmount) : 0;

      if (
        requestType === "Purchase Offer" &&
        (!Number.isFinite(parsedAmount) || parsedAmount <= 0)
      ) {
        return;
      }

      const newOffer = {
        id: generateOfferId(),
        propertyId: payload.propertyId,
        propertyTitle: payload.propertyTitle,
        location: payload.location,
        askingPrice: Number(payload.askingPrice) || 0,
        offerAmount: parsedAmount,
        requestType,
        preferredDate: payload.preferredDate || "",
        buyerName: (payload.buyerName || "").trim(),
        buyerEmail: (payload.buyerEmail || "").trim(),
        buyerPhone: (payload.buyerPhone || "").trim(),
        notes: (payload.notes || "").trim(),
        status: "pending",
        createdAt: new Date().toISOString(),
      };

      state.offers.unshift(newOffer);
    },
    withdrawOffer: (state, action) => {
      const target = state.offers.find((offer) => offer.id === action.payload);
      if (target) {
        target.status = "withdrawn";
      }
    },
    deleteOffer: (state, action) => {
      state.offers = state.offers.filter((offer) => offer.id !== action.payload);
    },
    clearOffers: (state) => {
      state.offers = [];
    },
  },
});

export const { submitOffer, withdrawOffer, deleteOffer, clearOffers } =
  offersSlice.actions;

export const selectAllOffers = (state) => state.offersReducer.offers;

export const selectPendingOffersCount = createSelector(
  [selectAllOffers],
  (offers) => offers.filter((offer) => offer.status === "pending").length
);

export default offersSlice.reducer;
