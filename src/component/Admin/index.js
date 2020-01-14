import * as React from 'react';
import PropTypes from 'prop-types';

class Admin extends React.Component {
  render() {
    return (
        <div>
            <a href="/addQuestion">Add Questions</a>
            <a href="/allResults">See results</a>
        </div>
    )
  }
}

Admin.propTypes = {
  className: PropTypes.string,
};

Admin.defaultProps = {
  className: '',
};

export default Admin;
