import './App.css';
import { Routes, Route } from "react-router-dom"
import Login from "./views/login/Login"
import { AuthorizationContext } from './hooks/useAuthHook';
import RequiredAuth from "./RequiredAuth"
import Nav from "./views/navbar/Nav"
import ShortwaveDash from './views/shortwaveDash/ShortwaveDash';
import RadioshackleHolder from "./views/radioshackleDash/RadioshackleHolder"
import Dash from "./views/dash/Dashboard"
import RadioShackleDash from "./views/radioshackleDash/Dash"
import AddRadioshackleStation from './views/radioshackleDash/AddRadioShackleStation';
import ShowAllStations from './views/radioshackleDash/ShowAllStations';
import RadioShackleIndividualRadioInfo from './views/radioshackleDash/RashIndividualStationInfo';
import RadioShackleRandomSearch from './views/radioshackleDash/RadioShackleRandomSearch';
import CheckAStation from './views/radioshackleDash/CheckAStation';
import RadioShackleDownloadStation from './views/radioshackleDash/RadioShackleDownloadStation';
import KibanaDash from './views/kibanaDash/KibanaDash';
import CronJobStatusTable from './views/cronJob/CronJobStatusTable';
import KibanaIndividualLog from './views/kibanaDash/KibanaIndividualLog';

function App() {
  const Test = () => <div>Test</div>

  return (
    <div className="App">
      <AuthorizationContext>
        <Nav />
        <Routes>
          <Route exact path='/' element={<RequiredAuth> <Dash /></RequiredAuth>} />
          <Route exact path="/login" element={<Login />} />
          <Route exact path="/dash" element={<RequiredAuth>  <Dash /></RequiredAuth>} />
          <Route exact path="/shortwave" element={<RequiredAuth><ShortwaveDash /></RequiredAuth>} />
          <Route exact path="/cronjob" element={<RequiredAuth><CronJobStatusTable /></RequiredAuth>} ></Route>
          <Route exact path="/radioshackle" element={<RequiredAuth><RadioshackleHolder /></RequiredAuth>} >
            <Route exact path="dash" element={<RadioShackleDash />} />
            <Route exact path="add" element={<AddRadioshackleStation />} />
            <Route exact path="stations" element={<ShowAllStations />} />
            <Route exact path="search" element={<RadioShackleRandomSearch />} />
            <Route exact path="check-a-station" element={<CheckAStation />} />
            <Route exact path="stations/:id" element={<RadioShackleIndividualRadioInfo />} />
            <Route exact path="search/:id" element={<RadioShackleIndividualRadioInfo />} />
            <Route exact path="/radioshackle/download-station" element={<RadioShackleDownloadStation />} />


          </Route>
          <Route exact path="/kibana" element={<RequiredAuth><KibanaDash /></RequiredAuth>} >
          </Route>
        </Routes>
      </AuthorizationContext>
    </div >
  );
}

export default App;
