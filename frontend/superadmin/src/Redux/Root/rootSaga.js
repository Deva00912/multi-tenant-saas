import { all } from "redux-saga/effects";
import { authWatcher } from "../Authentication/saga";
import { organisationsWatcher } from "../Organisation/saga";
import { featureFlagWatcher } from "../FeatureFlag/saga";

export default function* rootSaga() {
  yield all([authWatcher(), organisationsWatcher(), featureFlagWatcher()]);
}
