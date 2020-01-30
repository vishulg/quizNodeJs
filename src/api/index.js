// Example POST method implementation:
async function postData(url = '', data = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
  return await response.json(); 
}

export const addQuiz = async (params) => {
  await postData('http://localhost:7000/quiz/save/', params)
  .then((data) => {
    if(data) {
      window.location.href = 'http://'+window.location.host+'/admin';
    }
  });
};

export async function addUser(params) {
  await postData('http://localhost:7000/user/save/', params)
  .then((data) => {
    if(data) {
      sessionStorage.setItem('user_id', data);
      sessionStorage.setItem('quiz_id', params.category);
      window.location.href = 'http://'+window.location.host+'/quiz';
    }
  });
};
  
export async function getCategory() {
  const response = await fetch('http://localhost:7000/quiz/getCategory/', {
    method: "GET",
    headers: {
      'Content-Type': 'application/json'
    },
  })
  const data = await response.json(); 
  return data;
}

export async function getQuiz(params) {
  const response = await fetch('http://localhost:7000/quiz/getQuiz/', {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(params)
  })
  const data = await response.json(); 
  return data;
}

export async function addResult(params) {
  await postData('http://localhost:7000/result/save/', params)
  .then((data) => {
    if(data) {
      window.location.href = 'http://'+window.location.host+'/userResult';
    }
  });
};

export async function getResults() {
  const response = await fetch('http://localhost:7000/result/getAll/', {
    method: "GET",
    headers: {
      'Content-Type': 'application/json'
    },
  })
  const data = await response.json(); 
  return data;
}

export async function getUserResults(params) {
  const response = await fetch('http://localhost:7000/result/getOne/', {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(params)
  })
  const data = await response.json(); 
  return data;
}