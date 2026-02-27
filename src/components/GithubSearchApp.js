import React from "react";
import GithubSearch from './GithubSearch';
import Axios from 'axios';
import { clientId } from "./githubCredentials";
import { clientSecret } from "./githubCredentials";
import GithubProfile from './GithubProfile';
import GithubRepos from './GithubRepos';
class GithubSearchApp extends React.Component{
    constructor(props) {
      super(props)
      this.state={
        username : '',
        profile:{},
        repos:[],
        errorMessage:''
      }
    }
    pullUserName = (username)=>{
        this.setState({
            username: username
        });
        this.searchUserProfile(username);
        this.searchUserRepos(username);
    };

    searchUserProfile =(username)=>{
        let dataURL = `https://api.github.com/users/${username}?clientId=${clientId}&clientSecret=${clientSecret}`;
        Axios.get(dataURL).then((res)=>{
            this.setState({
                profile:res.data
            });
        }).catch((err)=>{
            this.setState({
                errorMessage:err
            });
        });
    };
    searchUserRepos =(username)=>{
        let dataURL = `https://api.github.com/users/${username}/repos?clientId=${clientId}&clientSecret=${clientSecret}`;
        Axios.get(dataURL).then((res)=>{
            this.setState({
                repos:res.data
            });
        }).catch((err)=>{
            this.setState({
                errorMessage:err
            });
        });
    };
    render(){
        return(
            <React.Fragment>
                {/*<pre>{JSON.stringify(this.state.repos)}</pre>*/}
                <div className="container">
                    <div className="row">
                        <div className="col">
                            <GithubSearch pushUserName = {this.pullUserName}/>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col">
                            {
                                Object.keys(this.state.profile).length !==0 ?
                                <React.Fragment>
                                    <GithubProfile profile={this.state.profile}/>
                                </React.Fragment>:null
                            }
                        </div>
                    </div>
                    <div className="row">
                        <div className="col">
                            {
                                this.state.repos.length >0 ?
                                <React.Fragment>
                                    <GithubRepos repos={this.state.repos}/>
                                </React.Fragment>:null
                            }
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    };
}
export default GithubSearchApp;