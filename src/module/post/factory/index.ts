import { IUser } from "../../../utiliti";
import { Post } from "../entity";
import { CreatePostDto } from "../post.dto";

export class PostFactoryService{
    createPost(createPostDTO:CreatePostDto,userId:IUser){
const newPost = new Post();
newPost.content = createPostDTO.content;
newPost.userId = userId._id;
newPost.reactions = [];
newPost.attachments = [];
return newPost;
  

      
        
    }
        updatePost(){}
  }

