import * as React from 'react';
import PropTypes from 'prop-types';

class Quiz extends React.Component {
  render() {
    return "Quiz"
  }
}

Quiz.propTypes = {
  className: PropTypes.string,
};

Quiz.defaultProps = {
  className: '',
};

export default Quiz;
