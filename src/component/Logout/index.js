import * as React from 'react';

export default class Logout extends React.Component {

    logout = () => {
        sessionStorage.removeItem("access_token");
        sessionStorage.removeItem("id_token");
        sessionStorage.removeItem("expires_at");
        window.location.href = 'http://'+window.location.host+'/login';
    }

    render() {
        return(
            <button onClick={this.logout}>Log Out</button>
        )
    }
}