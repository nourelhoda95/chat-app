import {Request , Response , NextFunction } from "express";
import { CreatePostDto } from "./post.dto";
import { PostFactoryService } from "./factory";
import { PostRepository } from "../../DB";
import { NotFoundException, REACTION, UnAuthorizedException } from "../../utiliti";
import { addReactionProvider } from "../../utiliti/common/providers/react.provider";
class PostService {
  private readonly postFactoryService = new PostFactoryService();
  private readonly postRepository = new PostRepository();
public  create = async (req:Request , res:Response , next:NextFunction)=>{
    const createPostDto : CreatePostDto  = req.body;
  const post=   this.postFactoryService.createPost(createPostDto,req.user);
const createPost=  await this.postRepository.create(post);
return res.status(201).json({
    success:true,
    message:"Post created successfully",
    data:{createPost},
});
   };
   public addReaction = async (req:Request , res:Response , next:NextFunction)=>{
    const {id} = req.params;
        const {reaction} = req.body;
    const userId = req.user._id;

  await addReactionProvider(this.postRepository , id , userId.toString() , reaction);
return res.sendStatus(204);

};
  
public getSpecific = async (req:Request , res:Response , next:NextFunction)=>{
    const {id} = req.params;
    const post=  await this.postRepository.getOne({_id:id},{},{populate:[
      {path:"userId" , select:"fullName firstName lastName"},
      {path:"reaction.userId" , select:"fullName firstName lastName"},
      {path:"comments.userId" , select:"fullName firstName lastName"},
      {path:"comments.reaction.userId" , select:"fullName firstName lastName"},
    ]});
    if(!post) throw new NotFoundException("Post not found");
    return res.status(200).json({
        success:true,
        message:"Post found successfully",
        data:{post},
    });
}
public deletePost = async (req:Request , res:Response , next:NextFunction)=>{
    const {id} = req.params;
    const postExist=  await this.postRepository.exist({_id:id});
    if(!postExist) throw new NotFoundException("Post not found");
if (postExist.userId.toString()!==req.user._id.toString()){
    throw new UnAuthorizedException("You are not authorized to delete this post");
}

    await this.postRepository.delete({_id:id});
    return res.status(200).json({
        success:true,
        message:"Post deleted successfully",
    });
}

};
export default new PostService();
