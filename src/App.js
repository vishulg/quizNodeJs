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
import PrivateRoute from './PrivateRoute';

const auth = new Auth();

class App extends React.Component {
  render() {
      return (
        <Router history={createBrowserHistory()}>
          <Switch>
              <Route exact path="/home" component={Home} />
              <Route path="/login" component={() => <Login auth={auth} />} />
              <PrivateRoute path="/admin" component={Admin} auth={auth} />
              <PrivateRoute path="/addQuiz" component={AddQuiz} auth={auth} />
              <PrivateRoute path="/allResults" component={AllResults} auth={auth} />
              <Route path="/quiz" component={Quiz} />
              <Route path="/userResult" component={UserResult} />
              <Route path="/callback" component={() => <Callback auth={auth} />} />
              <Redirect from="*" to="/home" />
          </Switch>
       </Router>
      );
  }
}

export default App;
