import * as React from 'react';
import PropTypes from 'prop-types';

class Home extends React.Component {
  render() {
    return "Home"
  }
}

Home.propTypes = {
  className: PropTypes.string,
};

Home.defaultProps = {
  className: '',
};

export default Home;
