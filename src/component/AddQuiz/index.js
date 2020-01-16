import * as React from 'react';
import PropTypes from 'prop-types';
import { addQuiz } from '../../api';
import Question from '../Question';

// const Question = `
// <input type="text" placeholder="Question" onChange={this.change}/>
// <input type="text" placeholder="Option 1"/>
// <input type="text" placeholder="Option 2"/>
// <input type="text" placeholder="Option 3"/>
// <input type="text" placeholder="Option 4"/>
// <select>
//   <option value={0} >Choose</option>
//   <option value={1} >1</option>
//   <option value={2} >2</option>
//   <option value={3} >3</option>
//   <option value={4} >4</option>
// </select>`;

class AddQuiz extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      category: "",
      data: [
        {
          question: '',
          option1: '',
          option2: '',
          option3: '',
          option4: '',
          answer: 0,
        }
      ]
    }
  }

  save = () => {
    const data = this.state;
    addQuiz(data);
  }

  addQuestion = () => {
    const obj = {
      question: '',
      option1: '',
      option2: '',
      option3: '',
      option4: '',
      answer: 0,
    };
    let { data } = this.state;
    data.push(obj);
    this.setState({
      data,
    })
  }

  categoryChange = (event) => {
    const category = event.target.value;
     this.setState ({
       category,
     })
   }

  onChange = (val, ref, i) => {
    const { data } = this.state;
    data[i][ref] = val;
    this.setState({
      data,
    })
  }

  render() {
    const { data } = this.state;
    return (
      <div>
        <input type="input" placeholder="Category" onChange={this.categoryChange} />
        <div id="question__wrapper">
          {data.map((item, index) => (
            <Question key={index} onChange={this.onChange} index={index} />
          ))}
        </div>
        <button type="button" onClick={this.addQuestion}>Add 1 Question</button>
        <button type="button" onClick={this.save}>Save</button>
      </div>
    )
  }
}

AddQuiz.propTypes = {
  className: PropTypes.string,
};

AddQuiz.defaultProps = {
  className: '',
};

export default AddQuiz;
