import { configureStore } from "@reduxjs/toolkit";
import {
	mediaUploadReducer,
	mediaViewerReducer,
	sidebarReducer,
	authReducer,
	projectReducer,
	screenEntityEditorReducer,
	blockEditorReducer,
} from "./Slices";
const reducers = {
	mediaViewer: mediaViewerReducer,
	sidebar: sidebarReducer,
	mediaUpload: mediaUploadReducer,
	auth: authReducer,
	project: projectReducer,
	screenEntityEditor: screenEntityEditorReducer,
	blockEditor: blockEditorReducer,
};

const store = configureStore({
	reducer: reducers,
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			serializableCheck: false,
		}),
});

// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type StoreState = ReturnType<typeof store.getState>;
export type StoreDispatch = typeof store.dispatch;

export default store;
