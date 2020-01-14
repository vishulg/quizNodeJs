import * as React from 'react';
import PropTypes from 'prop-types';

class Home extends React.Component {
  render() {
    return (
      <div>
        <h1>Quiz</h1>
        <input type="text" placeholder="Enter Name" />
        <a href="/quiz">Start</a>
      </div>
    )
  }
}

Home.propTypes = {
  className: PropTypes.string,
};

Home.defaultProps = {
  className: '',
};

export default Home;
