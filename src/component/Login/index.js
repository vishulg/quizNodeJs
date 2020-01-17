import * as React from 'react';

export default class Login extends React.Component {
    render() {
        return(
            <button onClick={this.props.auth.login}>Login</button>
        )
    }
}