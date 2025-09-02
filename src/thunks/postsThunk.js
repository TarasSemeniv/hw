import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getPosts = createAsyncThunk('posts/getPosts', async () => {
    const responce = await axios.get("https://jsonplaceholder.typicode.com/posts")
    return responce.data;
})

