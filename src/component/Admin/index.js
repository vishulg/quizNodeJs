import * as React from 'react';
import PropTypes from 'prop-types';
import Logout from '../Logout';

class Admin extends React.Component {
  render() {
    return (
        <div>
            <a href="/addQuiz">Add Quiz</a>
            <a href="/allResults">See results</a>
            <Logout />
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
