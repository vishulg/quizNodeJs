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
}