import { configureStore } from "@reduxjs/toolkit";
import anecdoteReducer from "./reducers/anecdoteReducer";
import filterReducer from "./reducers/filterReducer";
import notificationReducer from "./reducers/notificationReducer";

const store = configureStore({
  reducer: {
    anecdotes: anecdoteReducer, // Anekdoottien tilaa hoitaa anecdoteReducer
    filter: filterReducer, // Filtterin tilaa hoitaa filterReducer
    notification: notificationReducer, // notification-reduceri
  },
});

export default store;
