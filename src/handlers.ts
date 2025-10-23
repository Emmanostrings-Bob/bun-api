import { allPosts  } from "./db";

export async function getPosts () {
    try {
        return await allPosts
        
    } catch (e:unknown) {
        console.log(`error getting posts ${e}`)
    }
}

//get by Id
export async function getPost( id: number ) {
    try {
        const item = allPosts.find((i)=> i.id === id)
        return item;
    } catch (error) {
        console.log(`error getting post ${error}`)
    }
}

//create post
export async function createPost(options: {title: string, content: string}) {
    try {
        const { title, content,} = options;
        const newId = Math.max(...allPosts.map(post => post.id)) +1
        const newPost =  { id: newId, title: title, content: content}
        allPosts.push(newPost)
        return { message: "Post created", post: newPost };

        
    } catch (error) {
        console.log(error)
    }
}


//put
export async function updatePost(id: number, options: {title?: string, content?: string}) {
    try {
        const { title, content,} = options;
        const item = await allPosts.find((post) => post.id === id)
        if (!item) {
            throw new Error (`No post to update`)
        }
        if(title !== undefined) {
            item.title = title;
        }
        
        if(content !== undefined) {
            item.content = content;
        }

        return item;
        
    } catch (error: unknown) {
        if (error instanceof Error ) {
            console.error("Error updating post:", error.message);
            throw error;            
        } else {
            console.error("Unknown error updating post:", error);
            throw new Error("error occured");
        }
    }
}


//delete
export async function deletePost(postId: number) {
  try {
    const postIndex = allPosts.findIndex(post => post.id === postId);
    if (postIndex === -1) {
      throw new Error(`Post with id ${postId} not found`);
    }
    const deleted = allPosts.splice(postIndex, 1)[0];
    return { 
      message: "Post deleted successfully", 
      deleted 
    };
  } catch (error) {
    console.error("Error deleting post:", error);
    throw error;
  }
}
