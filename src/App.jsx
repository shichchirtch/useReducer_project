import {act, useEffect, useReducer} from 'react'
import './App.css'
import "./index.css";

//Rus
// 1. С помощью хука useReducer создайте виджет для отображения текущей даты.
// 2. В параграфе должна отображаться текущая дата в формате: Fri Dec 27 2025.
// 3. Кнопка Reset должна сбрасывать дату на текущую.
// 4. В поле ввода (input) пользователь вводит количество дней, которые нужно прибавить к текущей дате.
// 5. При нажатии на кнопку Show result должна отображаться дата, полученная после прибавления введённого количества дней к текущей дате.


const initialState = {
    candidate: [],
    newCandidat: '',
    status: 'loading'
}

function reducer(state, action) {
    switch (action.type) {
        case 'reset_votes':
            return {
                ...state,
                candidate: state.candidate.map(candidat => ({...candidat, votes: 0}))
            }

        case 'new_candidat':
            return {
                ...state,
                newCandidat: action.payload
            };

        case 'add_candidat':
            if (!action.payload.trim() ||
                state.candidate.some(candidat => candidat.name === action.payload)) {
                return state
            }

            return {
                ...state,
                candidate: [...state.candidate, {name: action.payload, votes: 0}], newCandidat: ''
            };

        case 'vote_up':
            return updateVote(state, action.payload, +1);

        case 'vote_down':
            return updateVote(state, action.payload, -1);
        case
        'dataRecieved' :
            return {...state, candidate: action.payload, status: 'ready'};
        case
        'dataFailed'
        :
            return {...state, status: 'error'};

        default:
            return state;
    }
}

function updateVote(state, name, delta) {
    return {
        ...state,
        candidate: state.candidate.map(candidat =>
            candidat.name === name ? {...candidat, votes: Math.max (candidat.votes + delta, 0)} : candidat
        )
    }
}


function VoteTracker() {
    const [state, dispatch] = useReducer(reducer, initialState)

    useEffect(() => {
        async function fetchData() {
            try {
                const res = await fetch('http://localhost:9001/candidates')
                if (!res.ok) {
                    throw new Error('Failed to fetch data')
                }
                const data = await res.json()
                dispatch({type: 'dataRecieved', payload: data})
            } catch (error) {
                console.error('EEEEEEEEEEEErrr = ', error);
                dispatch({type: "dataFailed"})
            }
        }

        fetchData()
    }, [])

    if (state.status === 'loading') {
        return <p>Loading</p>
    }

    if (state.status === 'error') {
        return <p>Somthing goes wrong...</p>
    }


    return (
        <>
            <h1>Vote Tracker</h1>
            <ul>
                {state.candidate.map(candidat => (
                    <li key={candidat.id}> {candidat.name} : {candidat.votes} votes
                        <button onClick={() => dispatch({type: 'vote_up', payload: candidat.name})}>
                            +</button>
                        <button onClick={() => dispatch({type: 'vote_down', payload: candidat.name})}>-</button>
                    </li>
                ))}
            </ul>
            <button onClick={() => dispatch({type: 'reset_votes'})}

            >Reset Votes
            </button>

            <div>
                <h2>Add Candidate</h2>
                <input
                    type="text" placeholder="Candidate name"
                    value={state.newCandidat}
                    onChange={(e) => dispatch({type: 'new_candidat', payload: e.target.value})}
                />
                <button onClick={() => dispatch({type: 'add_candidat', payload: state.newCandidat})}
                >Add
                </button>
            </div>
        </>
    );
}

export default VoteTracker;


// const initialState = {date: new Date(), inputValue: ''}
//
// function reducer(state, action) {
//     console.log('state = ', state)
//     console.log('action = ', action)
//     switch (action.type) {
//         case 'reset':
//             return {...state, date: new Date()}
//
//         case 'upd': {
//             return {...state, date: action.payload, inputValue: ''}
//         }
//         case "future":
//             return {...state, inputValue: action.payload};
//
//         default:
//             return new Error('Invalid');
//     }
// }
//
// function App() {
//
//     const [state, dispatch] = useReducer(reducer, initialState)
//
//
//     function showFuture() {
//         const value = parseInt(state.inputValue, 10)
//         const currentTag = new Date(state.date);
//
//         if (isNaN(value)) return;
//
//         currentTag.setDate(currentTag.getDate() + Number(state.inputValue));
//         dispatch({type: 'upd', payload: currentTag});
//     }
//
//
//     return (
//         <div className="app-container">
//             <p className="date-text">{state.date.toDateString()}</p>
//
//             <button className="btn"
//                     onClick={() => dispatch({type: 'reset'})}
//
//             >Reset
//             </button>
//
//             <div className="input-group">
//                 <input className="input" type="number" placeholder="Days after last update"
//                        value={state.inputValue}
//                        onChange={(e) => dispatch({type: 'future', payload: e.target.value})}
//                 />
//                 <button className="btn primary-btn"
//                         onClick={showFuture}
//                 >Show result
//                 </button>
//             </div>
//         </div>
//     );
// }
//
// export default App;


// const initialState = {count:0, inputValue:''}
//
// function reducer(state, action) {
//     console.log ('state = ', state)
//     console.log('action = ', action)
//     switch (action.type) {
//         case 'increment':
//             return {...state, count: state.count + 1};
//         case 'incrementBy':
//             return {...state, count: state.count + action.payload} ;
//         case 'inkBy':
//             return {...state, count: state.count + action.payload} ;
//         case 'dicrement':
//             return {...state, count: state.count - 1};
//         case 'reset':
//             return {...state, count: 0};
//         case 'updateInput':
//             return {...state, inputValue: action.payload}
//         default:
//             return new Error('Invalid');
//     }
// }
//
// export default function App() {
//
//     const [state, dispatch] = useReducer(reducer, initialState)
//
//     function handleInkBy(){
//         const value = parseInt(state.inputValue, 10)
//
//         if (!isNaN(value)) {
//
//             dispatch({type: 'inkBy', payload: value});
//         }
//             dispatch({type: 'updateInput', payload: ''});
//
//     }
//
//     return (
//         <>
//             <h1 className='text-2xl font-bold mb-8'>{state.count}</h1>
//
//             <div className='flex  justify-center gap-3 '>
//                 <button onClick={() => {
//                     console.log(+1)
//                     dispatch({type: 'increment'})
//                 }}
//                         className="bg-purple-500 text-white px-3 py-1 rounded font-sans"
//                 >+
//                 </button>
//
//                 <button onClick={() => {
//                     console.log(-1)
//                     dispatch({type: 'dicrement'})
//                 }}
//                         className="bg-green-400 text-white px-3 py-1 rounded font-bold text-xl"
//                 >-
//                 </button>
//
//                 <button onClick={() => {
//                     console.log(0)
//                     dispatch({type: 'reset'})
//                 }}
//                         className="bg-yellow-900 text-white px-3 py-1 rounded"
//                 >reset
//                 </button>
//
//                 <button onClick={() => {
//                     console.log(0)
//                     dispatch({type: 'incrementBy', payload: 5})
//                 }}
//                         className="bg-blue-600 text-white px-3 py-1 rounded"
//                 >+ 5
//                 </button>
//
//             </div>
//             <div>
//                 <input className='border border-gray-900 border-r-4 rounded-md'
//
//                     type='number' value={state.inputValue}
//                        onChange={(e) => dispatch({type: 'updateInput', payload: e.target.value})}/>
//
//                 <button  className='bg-amber-200 m-7 rounded-md text-2xl h-20 w-40
//                 font-bold border-4 border-blue-700 ' onClick={handleInkBy}>  Прибавь
//                 </button>
//
//                 text
//             </div>
//
//         </>
//     )
// }


//
// export default function App() {
//   const [count, setCount] = useState(0)
//
//   return (
//       <>
//         <h1 className='text-2xl font-bold mb-8'>{count}</h1>
//
//         <div className='flex  justify-center gap-3 '>
//           <button onClick={() => {
//             console.log(+1)
//             setCount((prev) => prev+1)
//           }}
//                   className="bg-purple-500 text-white px-3 py-1 rounded font-sans"
//           >+
//           </button>
//
//           <button onClick={() => {
//             console.log(-1)
//             setCount((prev)=> prev -1)
//           }}
//                   className="bg-green-400 text-white px-3 py-1 rounded font-bold text-xl"
//           >-
//           </button>
//
//           <button onClick={() => {
//             console.log(0)
//             setCount(0)
//           }}
//                   className="bg-yellow-900 text-white px-3 py-1 rounded"
//           >reset
//           </button>
//         </div>
//
//       </>
//   )
// }

