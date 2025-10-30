export default class TripItemView {
    constructor(trip) {
        this.trip = trip;
    }

    getElement() {
        const li = document.createElement("li");
        li.innerHTML = `
        <div>
            <strong>${this.trip.destination}</strong> — ${this.trip.date}  <br>
            ${this.trip.notes})
        </div>
        `;
        return li;
    }
}