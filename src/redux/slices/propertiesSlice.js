import { createSelector, createSlice } from "@reduxjs/toolkit";

export const initialFilters = {
  search: "",
  propertyType: "all",
  minBedrooms: "all",
  maxPrice: "",
  sortBy: "default",
};

const sampleProperties = [
  {
    id: "prop-101",
    title: "Oakridge Modern Family Home",
    location: "Austin, TX",
    price: 685000,
    propertyType: "House",
    bedrooms: 4,
    bathrooms: 3,
    areaSqFt: 2650,
    yearBuilt: 2021,
    features: ["Garage", "Garden", "Smart Thermostat", "Patio"],
    description:
      "Bright open-concept single-family home featuring white oak flooring, a chef's kitchen with quartz island, a fenced backyard, and a two-car attached garage.",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "prop-102",
    title: "Skyline Terrace Corner Apartment",
    location: "Seattle, WA",
    price: 495000,
    propertyType: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1180,
    yearBuilt: 2019,
    features: ["Balcony", "Gym Access", "Concierge", "Underground Parking"],
    description:
      "Corner unit on the 11th floor with floor-to-ceiling windows, private wrap-around balcony, stainless appliances, and walkable access to transit and cafes.",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "prop-103",
    title: "Solana Courtyard Pool Villa",
    location: "Scottsdale, AZ",
    price: 1290000,
    propertyType: "Villa",
    bedrooms: 5,
    bathrooms: 4.5,
    areaSqFt: 4120,
    yearBuilt: 2023,
    features: ["Pool", "Garage", "Outdoor Kitchen", "Garden"],
    description:
      "Single-level desert contemporary villa centered around a heated saltwater pool, shaded pergola, guest casita, and three-car climate-controlled garage.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "prop-104",
    title: "Pinecrest Scenic Residential Plot",
    location: "Asheville, NC",
    price: 215000,
    propertyType: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    areaSqFt: 18500,
    yearBuilt: null,
    features: ["Cleared Lot", "Road Access", "Utilities Ready", "Mountain View"],
    description:
      "Ready-to-build 0.42-acre residential parcel with underground electric, municipal water hookup at the street, and gentle elevation for custom home design.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "prop-105",
    title: "Harborview Loft Apartment",
    location: "San Diego, CA",
    price: 620000,
    propertyType: "Apartment",
    bedrooms: 1,
    bathrooms: 1.5,
    areaSqFt: 980,
    yearBuilt: 2018,
    features: ["Balcony", "Rooftop Deck", "In-Unit Laundry", "EV Charging"],
    description:
      "Industrial-modern loft with 11-foot ceilings, exposed concrete accents, private harbor-facing balcony, and dedicated EV-ready parking space.",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "prop-106",
    title: "Maplewood Craftsman House",
    location: "Portland, OR",
    price: 575000,
    propertyType: "House",
    bedrooms: 3,
    bathrooms: 2.5,
    areaSqFt: 2140,
    yearBuilt: 2016,
    features: ["Garden", "Fireplace", "Garage", "Home Office"],
    description:
      "Warm craftsman residence with covered front porch, dedicated main-floor study, cedar-fenced garden, and finished bonus room above the garage.",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "prop-107",
    title: "Azure Bay Waterfront Villa",
    location: "Sarasota, FL",
    price: 1650000,
    propertyType: "Villa",
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3680,
    yearBuilt: 2022,
    features: ["Pool", "Boat Dock", "Balcony", "Garage"],
    description:
      "Coastal villa with deep-water dockage, infinity-edge pool, hurricane-rated impact glass, and upper-level sunset terrace overlooking the bay.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "prop-108",
    title: "Meadowbrook Corner Building Plot",
    location: "Bozeman, MT",
    price: 295000,
    propertyType: "Plot",
    bedrooms: 0,
    bathrooms: 0,
    areaSqFt: 24000,
    yearBuilt: null,
    features: ["Corner Lot", "Surveyed", "Paved Street", "Trail Access"],
    description:
      "Level corner lot in a quiet residential subdivision with completed soil survey, paved frontage, and direct access to neighborhood walking trails.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
  },
];

export const initialPropertiesState = {
  properties: sampleProperties,
  savedIds: [],
  filters: initialFilters,
};

const propertiesSlice = createSlice({
  name: "properties",
  initialState: initialPropertiesState,
  reducers: {
    setPropertyFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetPropertyFilters: (state) => {
      state.filters = initialFilters;
    },
    toggleSavedProperty: (state, action) => {
      const propertyId = action.payload;
      const exists = state.savedIds.includes(propertyId);
      if (exists) {
        state.savedIds = state.savedIds.filter((id) => id !== propertyId);
      } else {
        state.savedIds.push(propertyId);
      }
    },
  },
});

export const {
  setPropertyFilters,
  resetPropertyFilters,
  toggleSavedProperty,
} = propertiesSlice.actions;

export const selectAllProperties = (state) => state.propertiesReducer.properties;
export const selectSavedIds = (state) => state.propertiesReducer.savedIds;
export const selectPropertyFilters = (state) => state.propertiesReducer.filters;

export const selectFilteredProperties = createSelector(
  [selectAllProperties, selectPropertyFilters],
  (properties, filters) => {
    const query = filters.search.trim().toLowerCase();
    const maxPrice = Number(filters.maxPrice);
    const minBeds =
      filters.minBedrooms === "all" ? null : Number(filters.minBedrooms);

    const filtered = properties.filter((property) => {
      if (query) {
        const matchesTitle = property.title.toLowerCase().includes(query);
        const matchesLocation = property.location.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLocation) return false;
      }

      if (
        filters.propertyType !== "all" &&
        property.propertyType !== filters.propertyType
      ) {
        return false;
      }

      if (minBeds !== null && property.bedrooms < minBeds) {
        return false;
      }

      if (filters.maxPrice !== "" && maxPrice > 0 && property.price > maxPrice) {
        return false;
      }

      return true;
    });

    if (filters.sortBy === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (filters.sortBy === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (filters.sortBy === "area-desc") {
      return [...filtered].sort((a, b) => b.areaSqFt - a.areaSqFt);
    }

    return filtered;
  }
);

export const selectSavedProperties = createSelector(
  [selectAllProperties, selectSavedIds],
  (properties, savedIds) =>
    properties.filter((property) => savedIds.includes(property.id))
);

export default propertiesSlice.reducer;
