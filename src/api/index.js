
export const addQuestion = async (params) => {
    console.log(params);
    
    let data;
    fetch('http://localhost:7000/questions/save/', {
        method: 'post',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(params),
       }).then(
        (result) => {
          data = result;
        },
        (error) => {
          data = error;
        }
    )
    console.log(data);
    return data;
};
  