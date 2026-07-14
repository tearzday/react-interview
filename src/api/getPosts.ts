interface Post {
    userId: number
    id: number
    title: string
    body: string
}

export async function getPosts(): Promise<Post[]> {
  return fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
}

