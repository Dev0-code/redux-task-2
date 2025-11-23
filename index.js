
const redux = require('redux')
const createStore = redux.createStore;
const combineReducers = redux.combineReducers;

const initialBlueBallState = {
    blueBall : 10
}

const initialRedBallState = {
    redBall : 15
}

const BUY_BLUEBALL = 'BUY_BLUEBALL'
const BUY_REDBALL = 'BUY_REDBALL'

function buy_blueBall(){
    return {
        type : 'BUY_BLUEBALL'
    }
}

function buy_redBall(){
    return {
        type : 'BUY_REDBALL'
    }
}

const reducerFnBlueBall = (state = initialBlueBallState,action) => {
    switch(action.type){
        case BUY_BLUEBALL:
            return {
                ...state,
                blueBall : state.blueBall - 1
            }
        default : return state
    }
}

const reducerFnRedBall = (state = initialRedBallState,action) => {
    switch(action.type){
        case BUY_REDBALL:
            return {
                ...state,
                redBall : state.redBall - 1
            }
        default : return state
    }
}

const rootReducer = combineReducers({
    blue : reducerFnBlueBall,
    red : reducerFnRedBall
})

const store = createStore(rootReducer)

console.log("Initial values :",store.getState())

const unsubscribe = store.subscribe(()=> console.log("Update Value :",store.getState()))

store.dispatch(buy_blueBall())
store.dispatch(buy_blueBall())
store.dispatch(buy_blueBall())
store.dispatch(buy_blueBall())
store.dispatch(buy_redBall())
store.dispatch(buy_redBall())
store.dispatch(buy_redBall())
store.dispatch(buy_redBall())
unsubscribe()

