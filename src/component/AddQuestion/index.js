import * as React from 'react';
import PropTypes from 'prop-types';
import { addQuestion } from '../../api';

class AddQuestion extends React.Component {

  save = () => {
    const obj = {
      question: 'question',
      option1: 'option1',
      option2: 'option2',
      option3: 'option3',
      option4: 'option4',
    }
    addQuestion(obj);
  }

  render() {
    return (
      <div>
        <input type="text" placeholder="Question"/>
        <input type="text" placeholder="Option 1"/>
        <input type="text" placeholder="Option 2"/>
        <input type="text" placeholder="Option 3"/>
        <input type="text" placeholder="Option 4"/>
        <button type="button" onClick={this.save}>Save</button>
      </div>
    )
  }
}

AddQuestion.propTypes = {
  className: PropTypes.string,
};

AddQuestion.defaultProps = {
  className: '',
};

export default AddQuestion;
