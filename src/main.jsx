import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import PostService from "./service/post.js";
import AuthService from "./service/auth.js";
import TokenStorage from "./db/token.js";
import HttpClient from "./notwork/http.js";
import { AuthProvider, AuthErrorEventBus } from "./context/AuthContext.jsx";
// import cors from "cors";
const baseURL = import.meta.env.VITE_REACT_APP_BASE_URL;
// const tokenStorage = new TokenStorage();
console.log(baseURL);
const tokenStorage = new TokenStorage();
const httpClient = new HttpClient(baseURL);
const authService = new AuthService(httpClient, tokenStorage);
const postService = new PostService(httpClient, tokenStorage);
const authErrorEventBus = new AuthErrorEventBus();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider
        authService={authService}
        authErrorEventBus={authErrorEventBus}
      >
        <App postService={postService} />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
