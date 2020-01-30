import * as React from 'react';
import PropTypes from 'prop-types';
import { getQuiz, addResult } from '../../api';
import './quiz.css';
import '../common.css';

class Quiz extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      questions: [],
    }
  }

  componentDidMount() {
    const quizId = sessionStorage.getItem('quiz_id');
    var obj = {
      quizId,
    }
    getQuiz(obj).then((res) => {
      const questions = res[0].data
      console.log(questions);
      const answers = [];
      const obj = {
        selected: '',
      }
      for(let i=0; i<questions.length; i++ ) {
        answers.push(obj);
      }
      this.setState({
        questions,
        answers,
      })
    });
  }

  endQuiz = () => {
    const { questions, answers } = this.state;
    let score = 0;
    answers.forEach((item, index) => {
      if(item.selected == questions[index].answer) {
        score++
      }
    });
    const finalScore = score+' out of '+answers.length;
    const obj = {
      result: finalScore,
      user_id: sessionStorage.getItem('user_id'),
      quiz_id: sessionStorage.getItem('quiz_id'),
    }
    addResult(obj);
  }

  onChange = (event, index) => {
    const { answers } = this.state;
    const obj = {
      selected: event.target.value,
    } 
    answers.splice(index,1,obj)
    this.setState({
      answers,
    })
  }

  render() {
    const { questions } = this.state;
    return (
      <div className="quiz">
        {questions.map((item, index) => 
          <div className="quiz__question" key={item._id}>
              <label className="quiz__question__label">{item.question}</label>
              <input type="radio" name={item._id} value={1} onClick={(e) => this.onChange(e, index)} /> {item.option1} <br />
              <input type="radio" name={item._id} value={2} onClick={(e) => this.onChange(e, index)} /> {item.option2} <br />
              <input type="radio" name={item._id} value={3} onClick={(e) => this.onChange(e, index)} /> {item.option3} <br />
              <input type="radio" name={item._id} value={4} onClick={(e) => this.onChange(e, index)} /> {item.option4} <br />
          </div>
        )}
        <button className="btn btn--primary quiz__btn--margin" type="button" onClick={this.endQuiz}>End</button>
      </div>
    )
  }
}

Quiz.propTypes = {
  className: PropTypes.string,
};

Quiz.defaultProps = {
  className: '',
};

export default Quiz;
