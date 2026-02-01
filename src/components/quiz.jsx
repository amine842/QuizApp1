import React, { useEffect, useState } from 'react'
import { useParams,Link } from 'react-router-dom'
import axios from 'axios';
import "./style/quiz.css"
function Quiz() {
    let {id} = useParams();
    const [quiz,setQuiz] = useState([]);
    const [index,setIndex] =  useState(0);
    const [one,setOne] = useState(true);
    const [score,setScore] = useState(false)
    const [result,setResult] = useState(0)
    const [next,setNext] = useState(true)
    useEffect(()=>{
        axios.get("http://localhost:4000/questions")
        .then(dt=>setQuiz(dt.data))
    },[])

    const [filtred, setFiltred] = useState([]);

useEffect(() => {
  if (quiz.length > 0) {
    const filteredQuiz = quiz.filter(q => q.categoryId == id);
    setFiltred(filteredQuiz);
  }
}, [quiz, id]);
    
    let handleAnswer = (answer,e)=>{
        let correctAnswer = filtred[index].options[filtred[index].answerIndex]
        if(one === true){
            if(answer === correctAnswer){
            e.currentTarget.classList.add("correct");
            setResult(result+10)
            setOne(false)  
          }
          else{
             e.currentTarget.classList.add("incorrect");
             setOne(false) 
          }
          const allOptions = e.currentTarget.parentElement.children;
          Array.from(allOptions).forEach((el)=>{
            if(el.textContent === correctAnswer){
               el.classList.add("correct");  
            }
          })
        }        
}

let nextQuestion = ()=>{
    if(one) return;
    const allOptions = document.querySelectorAll(".answers p");
    Array.from(allOptions).forEach(el=>{
        el.classList.remove("correct")
        el.classList.remove("incorrect")
    })
    console.log(allOptions);
    setOne(true);
    setIndex(index+1);
    
    if(index<filtred.length - 1){
        setIndex(index+1)
    }
    else{
        setScore(true)
    }
    
}
    if(filtred.length===0)return <p>...Loading</p>;
  return (
    <div className='quiz'>
        
        {score?
        <>
        <h1>i am stupid</h1>
        <h2>{result}</h2>
        <Link to="/acceuill">Reset</Link>
        </>
        :
        <>
            <h1>{index+1} - {filtred[index].question}</h1>
        <div className='answers'>
        {filtred[index].options.map((val,ind)=>{
            return(
                    <p onClick={(e)=>{handleAnswer(val,e)}} key={ind}>{val}</p>
           
            )
        })}
        </div>
        <button onClick={nextQuestion}>next</button>
        </>
        }
    </div>
  )
}

export default Quiz