import * as React from 'react';
import PropTypes from 'prop-types';

class UserResult extends React.Component {
  render() {
    return "UserResult"
  }
}

UserResult.propTypes = {
  className: PropTypes.string,
};

UserResult.defaultProps = {
  className: '',
};

export default UserResult;
