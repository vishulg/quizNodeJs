import * as React from 'react';
import PropTypes from 'prop-types';
import { getUserResults } from '../../api';
import './userresult.css';
import '../common.css';

class UserResult extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      results: '',
    }
  }

  componentDidMount() {
    const obj = {
      user_id: sessionStorage.getItem('user_id'),
    }
    getUserResults(obj).then((res) => {
      console.log(res);
      this.setState({
        results: res,
      })
    });
  }
  render() {
    const { results } = this.state;
    return (
      <div className="result">
        <h1>You got {results.result}</h1>
        <a className="btn btn--primary result__link" href="/home">Go to Home</a>
      </div>
    )
  }
}

UserResult.propTypes = {
  className: PropTypes.string,
};

UserResult.defaultProps = {
  className: '',
};

export default UserResult;
