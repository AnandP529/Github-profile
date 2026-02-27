import React from "react";
class GithubRepos extends React.Component{
    constructor(props) {
      super(props)
    
    }
    render(){
        return(
            <React.Fragment>
                <div className="card mt-3">
                    <div className="card-header">
                        <p className="h4">Your Repositories</p>
                    </div>
                    <div className="card-body">
                        <ul className="list-group">
                            {
                                this.props.repos.map((repo)=>{
                                    return (
                                        <li className="list-group-item d-flex justify-content-between align-items-center">
                                            <p className="h5">
                                                <a href={repo.html_url}target="_blank">{repo.name}</a>
                                            </p>
                                            <div><span className="badge bg-success me-2">
                                                ⭐ {repo.stargazers_count}
                                                </span>   
                                            </div>    
                                            <span className="badge bg-primary">
                                                👁 {repo.watchers_count}
                                            </span>
                                        </li>
                                    )
                                })
                            }
                        </ul>
                    </div>
                </div>
            </React.Fragment>
        );
    };
}
export default GithubRepos;