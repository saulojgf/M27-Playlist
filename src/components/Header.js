import React, {Component} from "react";

class Header extends Component {
    constructor(props) {
        super(props);
        this.state = {isLoggedIn: false};
        console.log("Constructor");
    }

    componentDidCatch() {
        console.log("Mounted!!");
    }
    shouldComponentUpdate(nextProps, nextState) {
        console.log(nextProps, nextState);
        return true;
    }
    componentDidUpdate () {
        console.log("Updated!");
    }
    componentWillUnmount () {
        console.log("Unmonted");
    }
    componentDidMount () {
        console.log("Component Mounted!");
    }

    singIn = () => {
        console.log("Button clicked");
        if(this.state.isLoggedIn === false) {
            this.setState({isLoggedIn: true});
        }else{
            this.setState({isLoggedIn: false});
        }
    }

    render() {
        return (
            <header className="header">
                <figure className="logo-ctner">
                    <img className="logo" src='img/logo.png' alt="logotipo"/>
                </figure>
                <search className="search-ctner">
                    <input className="input"></input>
                </search>
                <p className="user">{this.state.isLoggedIn ? "Sing In" : "Sing out"}</p>
            </header>
        );
    }
}

export default Header

