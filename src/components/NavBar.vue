<script>
export default {
  name: "Navbar",
  computed: {
    search: {
      get() {
        return this.$store.state.search;
      },

      set(value) {
        this.$store.commit("SET_SEARCH", value);
      },
    },
    totalProperties() {
      return this.$store.getters.totalProperties;
    },
    availableProperties() {
      return this.$store.getters.availableProperties;
    },
  },
  methods: {
    setSort(value) {
      this.$store.commit("SET_SORT_ORDER", value);
    },
  },
};
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#"> Homes & Beyond </a>
      <span class="navbar-text text-white me-3">
        <small>{{ availableProperties }}/{{ totalProperties }} Available</small>
      </span>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
        aria-controls="mainNavbar"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mainNavbar">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <a class="nav-link active" href="#">Listings</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#">About</a>
          </li>
        </ul>
        <form class="d-flex gap-2" @submit.prevent>
          <select
            class="form-select"
            style="max-width: 200px"
            @change="setSort($event.target.value)"
          >
            <option value="none">Sort: Default</option>
            <option value="asc">Price ↑ Low to High</option>
            <option value="desc">Price ↓ High to Low</option>
          </select>

          <input
            v-model="search"
            class="form-control"
            type="search"
            placeholder="Search properties..."
          />
        </form>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar-brand {
  letter-spacing: 0.5px;
}
</style>
