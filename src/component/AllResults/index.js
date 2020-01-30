import * as React from 'react';
import PropTypes from 'prop-types';
import { getResults } from '../../api';
import Logout from '../Logout';
import './allResults.css';

class AllResults extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      results: [],
    }
  }

  componentDidMount() {
    getResults().then((res) => {
      console.log(res);
      this.setState({
        results: res,
      })
    });
  }
  render() {
    const { results } = this.state;
    return (
      <div>
        <table className="table">
          <thead>
            <tr>
              <th>Sr No.</th>
              <th>Name</th>
              <th>Category</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {results.map((item,index) => (
              <tr key={index}>
                <td>{index+1}</td>
                <td>{item.user_id.name}</td>
                <td>{item.quiz_id.category}</td>
                <td>{item.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Logout />
      </div>
    )
  }
}

AllResults.propTypes = {
  className: PropTypes.string,
};

AllResults.defaultProps = {
  className: '',
};

export default AllResults;
