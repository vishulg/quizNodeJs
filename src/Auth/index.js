import auth0 from 'auth0-js';

export default class Auth {
    auth0 = new auth0.WebAuth({
        domain: "vishulg.au.auth0.com",
        clientID: "M8xgY30xwW6ldaHjDBX586IHq6EjTmXE",
        redirectUri: "http://localhost:3000/callback",
        audience: "https://vishulg.au.auth0.com/userinfo",
        responseType: "token id_token",
        scope: "openid"
    })

    constructor() {
        this.login = this.login.bind(this);
    }

    login() {
        this.auth0.authorize();
    }

    handleAuth() {
        this.auth0.parseHash((err, rslt) => {
            if(rslt && rslt.accessToken && rslt.idToken)  {
                let expiresAt = JSON.stringify((rslt.expiresIn) * 1000 * new Date().getTime());
                sessionStorage.setItem("access_token", rslt.accessToken);
                sessionStorage.setItem("id_token", rslt.idToken);
                sessionStorage.setItem("expires_at", expiresAt);
                window.location.href = 'http://'+window.location.host+'/admin';
            } else if(err) {
                console.log(err);
                window.location.href = 'http://'+window.location.host+'/login';
            } else {
                console.log('Incomplete data');
                window.location.href = 'http://'+window.location.host+'/login';
            }
        })
    }

    isAuthenticated() {
        let expiresAt = JSON.parse(sessionStorage.getItem("expires_at"));
        return new Date().getTime() < expiresAt;
    }
}