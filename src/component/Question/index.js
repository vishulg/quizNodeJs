import * as React from 'react';
import PropTypes from 'prop-types';
import './question.css';
import '../common.css';

class Question extends React.Component {
  render() {
    const { onChange, index } = this.props;
    return (
      <div className="question">
        <input className="input" type="text" placeholder="Question" onChange={(e) => onChange(e.target.value, 'question', index)}/>
        <input className="input" type="text" placeholder="Option 1" onChange={(e) => onChange(e.target.value, 'option1', index)}/>
        <input className="input" type="text" placeholder="Option 2" onChange={(e) => onChange(e.target.value, 'option2', index)}/>
        <input className="input" type="text" placeholder="Option 3" onChange={(e) => onChange(e.target.value, 'option3', index)}/>
        <input className="input" type="text" placeholder="Option 4" onChange={(e) => onChange(e.target.value, 'option4', index)}/>
        <select className="select" onChange={(e) => onChange(e.target.value, 'answer', index)}>
            <option value={0} >Choose</option>
            <option value={1} >1</option>
            <option value={2} >2</option>
            <option value={3} >3</option>
            <option value={4} >4</option>
        </select>
      </div>
    )
  }
}

Question.propTypes = {
  className: PropTypes.string,
  onChange: PropTypes.func,
  index: PropTypes.number,
};

Question.defaultProps = {
  className: '',
};

export default Question;
