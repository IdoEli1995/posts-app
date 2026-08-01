import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function fetchPosts() {
  const response = await axios.get(`${BASE_URL}/posts`);
  return response.data;
}

export async function fetchPost(postId) {
  const response = await axios.get(`${BASE_URL}/posts/${postId}`);
  return response.data;
}

export async function fetchComments(postId) {
  const response = await axios.get(`${BASE_URL}/comments`, {
    params: { postId },
  });
  return response.data;
}

export async function createPost(newPost) {
  const response = await axios.post(`${BASE_URL}/posts`, newPost);
  return response.data;
}
