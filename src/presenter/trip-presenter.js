export default class TripPresenter {
    constructor(model, view) {
        this.model = model;
        this.view = view;
    }

    init() {
        const trips = this.model.getTrips();
        this.view.renderTrips(trips);
    }
}