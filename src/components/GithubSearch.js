import React from "react";
class GithubSearch extends React.Component{
    constructor(props) {
      super(props)
      this.state ={
        username :''
      }
    }
    updateInput = (event)=>{
        this.setState({
            username : event.target.value
        });
    };
    submitSearch =(event)=>{
        event.preventDefault();
        this.props.pushUserName(this.state.username);
    }
    render(){
        return(
            <React.Fragment>
                <div className="card mt-3">
                    <div className="card-header bg-secondary text-white">
                        <p className="h4">GIthub Profile Search</p>
                    </div>
                    <div className="card-body">
                        <form className="form-inline " onSubmit={this.submitSearch}>
                            <div className="form-group">
                                <input 
                                value={this.state.username}
                                onChange={this.updateInput}
                                type="search" className="form-control" placeholder="Github user" size= "40"/>
                                
                            </div>
                            <div>
                                <input type="submit" value="search" className="btn btn-secondary btn-sm"/>
                            </div>
                        </form>
                    </div>
                </div>
            </React.Fragment>
        );
    };
}
export default GithubSearch;