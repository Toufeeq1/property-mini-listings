import { createStore } from 'vuex';
const store = createStore({
  state: {
    properties: [
      {
        id: 1,
        title: "Sea View Studio - Clifton",
        location: "Clifton, Cape Town",
        price: 1200,
        type: "Studio",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
        available: true,
      },
      {
        id: 2,
        title: "Sunny Two-Bedroom in Noordhoek",
        location: "Noordhoek, Cape Town",
        price: 900,
        type: "Apartment",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
        available: false,
      },
      {
        id: 3,
        title: "Modern Loft near V&A Waterfront",
        location: "V&A Waterfront, Cape Town",
        price: 1750,
        type: "Loft",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
        available: true,
      },
      {
        id: 4,
        title: "Cozy Cottage - Constantia",
        location: "Constantia, Cape Town",
        price: 650,
        type: "Cottage",
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80",
        available: true,
      },
      {
        id: 5,
        title: "Luxury Penthouse - Camps Bay",
        location: "Camps Bay, Cape Town",
        price: 2800,
        type: "Penthouse",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
        available: true,
      },
      {
        id: 6,
        title: "Charming Garden Flat - Newlands",
        location: "Newlands, Cape Town",
        price: 750,
        type: "Apartment",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
        available: true,
      },
      {
        id: 7,
        title: "Spacious Family Home - Hout Bay",
        location: "Hout Bay, Cape Town",
        price: 1950,
        type: "House",
        image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
        available: false,
      },
      {
        id: 8,
        title: "Beachfront Apartment - Blouberg",
        location: "Bloubergstrand, Cape Town",
        price: 1400,
        type: "Apartment",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
        available: true,
      },
      {
        id: 9,
        title: "Historic Victorian - Observatory",
        location: "Observatory, Cape Town",
        price: 850,
        type: "House",
        image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80",
        available: true,
      },
      {
        id: 10,
        title: "Minimalist Studio - Woodstock",
        location: "Woodstock, Cape Town",
        price: 680,
        type: "Studio",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
        available: true,
      },
      {
        id: 11,
        title: "Mountain View Chalet - Tokai",
        location: "Tokai, Cape Town",
        price: 1100,
        type: "Chalet",
        image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&q=80",
        available: false,
      },
      {
        id: 12,
        title: "Trendy Loft - De Waterkant",
        location: "De Waterkant, Cape Town",
        price: 1650,
        type: "Loft",
        image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80",
        available: true,
      },
      {
        id: 13,
        title: "Rustic Farmhouse - Durbanville",
        location: "Durbanville, Cape Town",
        price: 1300,
        type: "House",
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80",
        available: true,
      },
      {
        id: 14,
        title: "Contemporary Two-Bed - Sea Point",
        location: "Sea Point, Cape Town",
        price: 1550,
        type: "Apartment",
        image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80",
        available: true,
      },
      {
        id: 15,
        title: "Elegant Townhouse - Gardens",
        location: "Gardens, Cape Town",
        price: 2200,
        type: "Townhouse",
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
        available: false,
      },
      {
        id: 16,
        title: "Budget-Friendly Bachelor - Mowbray",
        location: "Mowbray, Cape Town",
        price: 550,
        type: "Studio",
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80",
        available: true,
      },
    ],
    search: "",
    sortOrder: "none",
    bookmarks: JSON.parse(localStorage.getItem('propertyBookmarks')) || []
  },
  getters: {
    filteredAndSortedProperties(state) {
      const term = state.search.toLowerCase();

      let results = state.properties.filter(property =>
        property.title.toLowerCase().includes(term) ||
        property.location.toLowerCase().includes(term) ||
        property.type.toLowerCase().includes(term)
      );

      if (state.sortOrder === "asc") {
        results = [...results].sort((a, b) => a.price - b.price);
      }
      else if (state.sortOrder === "desc") {
        results = [...results].sort((a, b) => b.price - a.price);
      }

      return results;
    },
    isBookmarked: (state) => (propertyId) => {
      return state.bookmarks.includes(propertyId);
    },
    totalProperties(state) {
      return state.properties.length;
    },
    availableProperties(state) {
      return state.properties.filter(p => p.available).length;
    }
  },
  mutations: {
    SET_SEARCH(state, value) {
      state.search = value;
    },
    SET_SORT_ORDER(state, order) {
      state.sortOrder = order;
    },
    TOGGLE_BOOKMARK(state, propertyId) {
      const index = state.bookmarks.indexOf(propertyId);
      if (index > -1) {
        state.bookmarks.splice(index, 1);
      } else {
        state.bookmarks.push(propertyId);
      }
      localStorage.setItem('propertyBookmarks', JSON.stringify(state.bookmarks));
    }
  },
  actions: {

  }
});

export default store