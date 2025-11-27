
const initialState = {
    laoding : false,
    users : [],
    error : null
}

const userReducer = (state  = initialState,action) => {
    switch(action.type){
        case 'FETCH_USERS_REQUEST':
            return {
                ...state,
                laoding : true
            }
        case 'FETCH_USERS_SUCCESS':
            return {
                laoding : false,
                users : action.payload,
                error : null
            }
        case 'FETCH_USERS_ERROR':
            return {
                laoding : false,
                users : [],
                error : action.payload
            }
        default :
            return state
    }
}

export default userReducer