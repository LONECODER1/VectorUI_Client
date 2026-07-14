import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserState, UserData, ComponentData } from "./types";


const initialState: UserState = {
    userData: null,
    allUsers: [],
    allcomponents: []
};

const userSlice = createSlice({
    name:"user",
    initialState,
    reducers:{
        setUserData:(state, action: PayloadAction<UserData | null>)=>{
            state.userData = action.payload
        },
         setAllUsers:(state, action: PayloadAction<UserData[]>)=>{
            state.allUsers = action.payload
        },
         setAllComponents:(state, action: PayloadAction<ComponentData[]>)=>{
            state.allcomponents = action.payload
        },
        
    }
})

export const {setUserData } = userSlice.actions
export const {setAllUsers } = userSlice.actions
export const {setAllComponents } = userSlice.actions
export default userSlice.reducer