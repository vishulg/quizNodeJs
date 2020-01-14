import React from 'react';
import './App.css';
import { Router, Route, Switch, Redirect } from "react-router";
import { createBrowserHistory } from 'history';
import Home from './component/Home';
import Admin from './component/Admin';
import AddQuestion from './component/AddQuestion';
import AllResults from './component/AllResults';
import Quiz from './component/Quiz';
import UserResult from './component/UserResult';

class App extends React.Component {
  render() {
      return (
        <Router history={createBrowserHistory()}>
          <Switch>
              <Route exact path="/home" component={Home} />
              <Route path="/admin" component={Admin} />
              <Route path="/addQuestion" component={AddQuestion} />
              <Route path="/allResults" component={AllResults} />
              <Route path="/quiz" component={Quiz} />
              <Route path="/userResult" component={UserResult} />
              <Redirect from="*" to="/home" />
          </Switch>
       </Router>
      );
  }
}

export default App;
