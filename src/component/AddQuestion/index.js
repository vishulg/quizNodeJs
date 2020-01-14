import * as React from 'react';
import PropTypes from 'prop-types';

class AddQuestion extends React.Component {
  render() {
    return "AddQuestion"
  }
}

AddQuestion.propTypes = {
  className: PropTypes.string,
};

AddQuestion.defaultProps = {
  className: '',
};

export default AddQuestion;
