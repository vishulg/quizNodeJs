import * as React from 'react';
import PropTypes from 'prop-types';

class Admin extends React.Component {
  render() {
    return "Admin"
  }
}

Admin.propTypes = {
  className: PropTypes.string,
};

Admin.defaultProps = {
  className: '',
};

export default Admin;
