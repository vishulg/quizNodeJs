import * as React from 'react';
import PropTypes from 'prop-types';
import { addQuiz } from '../../api';
import Question from '../Question';
import Logout from '../Logout';
import '../common.css';
import './addQuiz.css';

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
      <div className="addQuiz">
        <input className="input addQuiz__category" type="input" placeholder="Category" onChange={this.categoryChange} />
        <div id="question__wrapper">
          {data.map((item, index) => (
            <Question key={index} onChange={this.onChange} index={index} />
          ))}
        </div>
        <div className="addQuiz__btn">
          <button className="btn btn--primary addQuiz__btn--primary" type="button" onClick={this.addQuestion}>Add Question</button>
        </div>
        <button className="btn btn--success addQuiz__btn--success" type="button" onClick={this.save}>Save Quiz</button>
        <Logout />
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
