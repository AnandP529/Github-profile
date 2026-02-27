import React from "react";
class GithubProfileCard extends React.Component{
    constructor(props) {
      super(props)
    
    }
    render(){
        return(
            <React.Fragment>
                <div className="card mt-3">
                    <img src={this.props.profile.avatar_url}alt="" className="img-fluid"/>
                    <div className="card-body">
                        <p className="h4">{this.props.profile.name}</p>
                        <p className="h4">{this.props.profile.id}</p>
                        <p className="h4">{this.props.profile.bio}</p>
                        <a href={this.props.profile.html_url} className="btn btn-success btn-sm" target="blank">Profile</a>
                    </div>
                </div>
            </React.Fragment>
        );
    };
}
export default GithubProfileCard;