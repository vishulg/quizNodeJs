import * as React from 'react';
import PropTypes from 'prop-types';
import { addUser, getCategory } from '../../api';
import './home.css';
import '../common.css';

class Home extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      categories: [],
      category: '',
    }
  }

  componentDidMount() {
    getCategory().then((res) => {
      this.setState({
        categories: res,
      })
    });
    sessionStorage.removeItem('user_id');
    sessionStorage.removeItem('quiz_id');
  }

  nameChange = (event) => {
   const name = event.target.value;
    this.setState ({
      name,
    })
  }

  categoryChange = (event) => {
    const category = event.target.value;
     this.setState ({
      category,
     })
   }

  startQuiz = async () => {
    const { name, category} = this.state;
    const obj = {
      name,
      category,
    }
    addUser(obj);
  }

  render() {
    const { categories } = this.state;
    return (
      <div className="home">
        <h1 className="home__heading">Quiz</h1>
        <div className="home__form">
          <input className="input home__form--margin" type="text" placeholder="Enter Name" onChange={this.nameChange} />
          <select className="select home__form--margin" onChange={this.categoryChange}>
            <option value="">Select</option>
            {categories.map((item) => 
              <option key={item._id} value={item._id}>{item.category}</option>
            )}
          </select>
          <button className="btn btn--success home__form--margin" type="button" onClick={this.startQuiz} >Start</button>
        </div>
        {/* <a href="/quiz">Start</a> */}
      </div>
    )
  }
}

Home.propTypes = {
  className: PropTypes.string,
};

Home.defaultProps = {
  className: '',
};

export default Home;
