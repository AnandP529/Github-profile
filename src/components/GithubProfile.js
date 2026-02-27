import React from "react";
import GithubProfileCard from './GithubProfileCard';
import GithubProfileDetails from './GithubProfileDetails';
class GithubProfile extends React.Component{
    constructor(props) {
      super(props)
    
    }
    render(){
        return(
            <React.Fragment>
                {/*<h1 className="mt-3">Github Profile</h1>
                <pre>{JSON.stringify(this.props.profile)}</pre>*/}
                <div className="row">
                    <div className="col-md-3">
                        {
                            Object.keys(this.props).length!==0 ? 
                            <React.Fragment>
                                <GithubProfileCard profile={this.props.profile}/>
                            </React.Fragment>:null
                        }
                    </div>
                    <div className="col-md-9">
                        
                        {
                            Object.keys(this.props).length!==0 ? 
                            <React.Fragment>
                                <GithubProfileDetails profile={this.props.profile}/>
                            </React.Fragment>:null
                        }
                    </div>
                </div>
            </React.Fragment>
        );
    };
}
export default GithubProfile;