import * as React from 'react';
import Logout from '../Logout';
import '../common.css';
import './admin.css';


class Admin extends React.Component {
  render() {
    return (
        <div className="admin">
            <a className="btn btn--primary admin__btn admin__btn--add" href="/addQuiz">Add Quiz</a>
            <a className="btn btn--primary admin__btn admin__btn--results" href="/allResults">See results</a>
            <Logout />
        </div>
    )
  }
}

export default Admin;
