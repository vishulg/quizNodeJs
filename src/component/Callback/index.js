import * as React from 'react';

export default class Callbacl extends React.Component{
    componentDidMount() {
        this.props.auth.handleAuth();
    }
    render() {
        return "Loading...."
    }
}