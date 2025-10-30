import TripItemView from "./trip-item-view.js";

export  default class TripListView {
  constructor() {
    this.container = document.getElementById("trip-list");
  }

  renderTrips(trips) {
    this.container.innerHTML = '';
    trips.forEach((trip) => {
      const tripView = new TripItemView(trip);
      this.container.appendChild(tripView.getElement());
    })
  }
}