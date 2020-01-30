import * as React from 'react';
import './logout.css';
import '../common.css';

export default class Logout extends React.Component {

    logout = () => {
        sessionStorage.removeItem("access_token");
        sessionStorage.removeItem("id_token");
        sessionStorage.removeItem("expires_at");
        window.location.href = 'http://'+window.location.host+'/login';
    }

    render() {
        return(
            <button className="btn btn--danger logout__button" onClick={this.logout}>Log Out</button>
        )
    }
}