import { configureStore } from '@reduxjs/toolkit';
import userReducer from './authSlice';
import classReducer from './classSlice';
import liveMonitorReducer from './liveMonitoringSlice';
import feedbackReducer from './feedbackSlice';
import prepStatusReducer from './prepStatusSlice';
import quizViewReducer from './quizViewSlice';
import prepClassReducer from './prepClassSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    classes: classReducer,
    liveMonitor: liveMonitorReducer,
    feedback: feedbackReducer,
    prepStatus: prepStatusReducer,
    quizView: quizViewReducer,
    prepClass: prepClassReducer,
  },
});
