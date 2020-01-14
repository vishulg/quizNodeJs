import React from 'react';
import './App.css';
import { Router, Route, Switch, Redirect } from "react-router";
import Home from './component/Home';
import Admin from './component/Admin';
import { createBrowserHistory } from 'history'; 

class App extends React.Component {
  constructor(props) {
      super(props);
  }

  render() {
      return (
        <Router history={createBrowserHistory()}>
          <Switch>
              <Route exact path="/home" component={Home} />
              <Route path="/admin" component={Admin} />
              {/* <Route path="/register" component={RegisterPage} /> */}
              <Redirect from="*" to="/home" />
          </Switch>
       </Router>
      );
  }
}

export default App;
