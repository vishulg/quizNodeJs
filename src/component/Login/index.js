import * as React from 'react';
import '../common.css';
import './login.css';

export default class Login extends React.Component {
    render() {
        return(
            <div className="wrapper">
                <h1 className="wrapper__heading">Quiz App</h1>
                <button className="btn btn--primary wrapper__btn" onClick={this.props.auth.login}>Login</button>
            </div>
        )
    }
}