import TripModel from "./src/model/trip-model.js"
import TripListView from "./src/view/trip-list-view.js"
import TripPresenter from "./src/presenter/trip-presenter.js"

const model = new TripModel();
const view = new TripListView();
const presenter = new TripPresenter(model, view);

presenter.init();