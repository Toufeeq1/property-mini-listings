<script>
export default {
  name: "Card",
  computed: {
    properties() {
      return this.$store.getters.filteredAndSortedProperties;
    },
  },
  methods: {
    toggleBookmark(propertyId) {
      this.$store.commit("TOGGLE_BOOKMARK", propertyId);
    },
    isBookmarked(propertyId) {
      return this.$store.getters.isBookmarked(propertyId);
    },
  },
};
</script>

<template>
  <div class="row">
    <div
      v-for="property in properties"
      :key="property.id"
      class="col-md-4 mb-4"
    >
      <div class="card h-100 shadow-sm">
        <img :src="property.image" class="card-img-top" :alt="property.title" />
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <h5 class="card-title mb-0">
              {{ property.title }}
            </h5>
            <button
              class="btn btn-sm"
              :class="
                isBookmarked(property.id)
                  ? 'btn-primary'
                  : 'btn-outline-primary'
              "
              @click="toggleBookmark(property.id)"
              title="Bookmark this property"
            >
              <i
                :class="
                  isBookmarked(property.id) ? 'bi bi-heart-fill' : 'bi bi-heart'
                "
              ></i>
            </button>
          </div>
          <p class="text-muted mb-1">
            <i class="bi bi-geo-alt"></i>
            {{ property.location }}
          </p>
          <span class="badge bg-secondary mb-2 w-fit">
            {{ property.type }}
          </span>

          <p class="fs-5 fw-bold text-primary mb-2">
            R {{ property.price.toLocaleString() }} / night
          </p>
          <p
            class="mb-3"
            :class="property.available ? 'text-success' : 'text-danger'"
          >
            {{ property.available ? "Available" : "Fully booked" }}
          </p>
          <button
            class="btn btn-primary mt-auto"
            :disabled="!property.available"
          >
            {{ property.available ? "Book Now" : "Unavailable" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.w-fit {
  width: fit-content;
}

.card-img-top {
  height: 200px;
  object-fit: cover;
}
</style>
