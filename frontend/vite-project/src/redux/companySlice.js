import { createSlice } from "@reduxjs/toolkit";

const initialState = {
        singleCompany:null,
        companies:[],
        searchCompanyByText:"",
    }

const companySlice = createSlice({
    name:"company",
    initialState:{
        singleCompany:null,
        companies:[],
        searchCompanyByText:"",
    },
    reducers:{
        // actions
        setSingleCompany:(state,action) => {
            state.singleCompany = action.payload;
        },
        setCompanies:(state,action) => {
            state.companies = action.payload;
        },
        setSearchCompanyByText:(state,action) => {
            state.searchCompanyByText = action.payload;
        },
        logoutCompany: ()=> initialState,
    }
});
export const {setSingleCompany, setCompanies,setSearchCompanyByText,logoutCompany} = companySlice.actions;
export default companySlice.reducer;