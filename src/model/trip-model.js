import { trips } from "../../mock/mock.js";


export default class TripModel {
    constructor() {
        this.trips = [...trips];
    }

  getTrips() {
    return this.trips;
  }

  addTrip(trip) {
    this.trips.push({ id: generateId(), ...trip });
  }

  deletetrip(id) {
    this.trips = this.trips.filter(trip => trip.id !== id);
  }
}