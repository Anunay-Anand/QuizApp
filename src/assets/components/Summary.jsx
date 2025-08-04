import quizCompletingImage from '../../assets/quiz-complete.png';
import QUESTIONS from '../../questions.js';

function findPercentage(userAnswers) {
    const total = userAnswers.length;
    let skipped = 0;
    let correct = 0;
    let wrong = 0;

    userAnswers.forEach((answer, index) => {
        if (answer === null) skipped++;
        else if (answer === QUESTIONS[index].answers[0]) correct++;
        else wrong++;
    });

    return {
        skipped: ((skipped / total) * 100).toFixed(1),
        correct: ((correct / total) * 100).toFixed(1),
        wrong: ((wrong / total) * 100).toFixed(1)
    };
}

export default function Summary({ userAnswers }) {
    
    const { skipped, correct, wrong } = findPercentage(userAnswers); 
    
    return (
        <section id="summary">
            <img src={quizCompletingImage} alt="Trophy Icon" />
            <h2>Quiz Completed!</h2>
            <div id="summary-stats">
                <p>
                    <span className="number">{ skipped }%</span>
                    <span className="text">skipped</span>
                </p>
                <p>
                    <span className="number">{ correct }%</span>
                    <span className="text">answered correctly</span>
                </p>
                <p>
                    <span className="number">{ wrong }%</span>
                    <span className="text">answered incorrectly</span>
                </p>
            </div>
            <ol>
                { userAnswers.map((answer, index) => {
                    let cssClass = 'user-answer';
                    
                    if(answer === null) cssClass += ' skipped';
                    else if (answer === QUESTIONS[index].answers[0]) cssClass += ' correct';
                    else cssClass += ' wrong';

                    
                    return (
                        <li key={ QUESTIONS[index].id }>
                            <h3>{ index + 1 }</h3>
                            <p className="question">{ QUESTIONS[index].text }</p>
                            <p className={ cssClass }>{ answer ?? 'Skipped' }</p>
                        </li>
                    );
                }) 
                }
            </ol>
        </section>
    );
};
