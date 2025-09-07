import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
// CreateAsyncTunk(Prefix ,ThunkFunction)  --> to create Thunk function

export const fetchWeather = createAsyncThunk("WeatherApi/fetchWeather", async () => {
    console.log("Fetch weather called");
    const response = await axios
        .get(
            "https://api.openweathermap.org/data/2.5/weather?lat=30.033333&lon=31.233334&appid=677c6d908e60844cc7839ecdd799a27b"
            //     ,
            //   {
            //     cancelToken: new axios.CancelToken((c) => {
            //       cancelAxios = c;
            //     })
            //   }
        );
     // handle success
      const responseTemp = Math.round(response.data.main.temp - 272.15);
      const min = Math.round(response.data.main.temp_min - 272.15);
      const max = Math.round(response.data.main.temp_max - 272.15);
    const description = response.data.weather[0].description;
    const responseIcon = response.data.weather[0].icon;
    console.log(response);
    //~ any thing we retuned inside the thunk function represent the payload
    return {number:responseTemp , min , max  , description , icon:responseIcon}
});


export const weatherApiSlice = createSlice({
  name: "weatherApi",
  initialState: {
      result: "empty",
      weather: {},
      isLoading: false,
  },
  reducers: {
    changeResult: (state, action) => {
      state.result = "Changed";
    }
    }
    ,
  // extraReducers for handling the lifecycle of the async thunk
    extraReducers(builder) {
        // for builder can add many cases that represent the actions that called automatically  depneding on async function that called
        //addCase(actionType, callback (state , action) we the action called)
        //* can write the action type as --> fetchWeather.pending
        builder.addCase("WeatherApi/fetchWeather/pending", (state , action) => {
            // console.log( ` ==================`)
            // console.log( state)
            // console.log(action)
            state.isLoading = true;
        }).addCase(fetchWeather.fulfilled, (state, action) => {
            // console.log(action)
            state.isLoading = false;
            state.weather = action.payload;
        }).addCase(fetchWeather.rejected, (state, action) => {
            state.isLoading = false;
        })
  }
});

export const { changeResult } = weatherApiSlice.actions;
export default weatherApiSlice.reducer;


// * when you open Reudx dev tool you will find 3 new action types
// * WeatherApi/fetchWeather/pending
// * WeatherApi/fetchWeather/fulfilled
// * WeatherApi/fetchWeather/rejected
// * you can add loader depending on these action types



// && can use mutation with redux --> redux have libaray in background make copy of state and edit it 
// && thunk function do dispatch by default not need write dispatch , we have prefixes that present action type ,and we have the return the present the action payload 