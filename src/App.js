import React from 'react';
import './App.css';
import { Router, Route, Switch, Redirect } from "react-router";
import { createBrowserHistory } from 'history';
import Home from './component/Home';
import Admin from './component/Admin';
import AddQuiz from './component/AddQuiz';
import AllResults from './component/AllResults';
import Quiz from './component/Quiz';
import UserResult from './component/UserResult';
import Login from './component/Login';
import Auth from './Auth';
import Callback from './component/Callback';

const auth = new Auth();

class App extends React.Component {
  render() {
      return (
        <Router history={createBrowserHistory()}>
          <Switch>
              <Route exact path="/home" component={Home} />
              <Route path="/login" component={() => <Login auth={auth} />} />
              <Route path="/admin" component={Admin} />
              <Route path="/addQuiz" component={AddQuiz} />
              <Route path="/allResults" component={AllResults} />
              <Route path="/quiz" component={Quiz} />
              <Route path="/userResult" component={UserResult} />
              <Route path="/callback" component={Callback} />
              <Redirect from="*" to="/home" />
          </Switch>
       </Router>
      );
  }
}

export default App;
