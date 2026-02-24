  import { Request, Response } from "express";
import { PostRepository, commentRepository as CommentRepository } from "../../DB";
import { IComment, NotFoundException, UnAuthorizedException } from "../../utiliti";
import CommentFactoryService from "./factory";
import { CreateCommentDto } from "./comment.dto";
import { addReactionProvider } from "../../utiliti/common/providers/react.provider";
  class CommentService {
    private readonly postRepository = new PostRepository();
    private readonly commentRepository = new CommentRepository();
    private readonly commentFactoryService = new CommentFactoryService();
  public  create = async (req: Request, res: Response) => {
    const {postId , id } = req.params;

    const createCommentDto : CreateCommentDto = req.body;

    const postExist = await this.postRepository.exist({_id: postId});
    if(!postExist) throw new NotFoundException("post not found");

    let commentExist : IComment | any =undefined;
    if(id){
      commentExist = await this.commentRepository.exist({_id: id});
      if(!commentExist) throw new NotFoundException("comment not found");

    }
    const comment =this.commentFactoryService.createComment(createCommentDto , req.user,
       postExist,commentExist);
    const createdComment =   await this.commentRepository.create(comment);
    // createdComment.parentIds =[]; 
    // createdComment.markModified("parentIds");
    // await createdComment.save();
    return res.status(201).json({message:"comment created successfully", success:true, data:{createdComment}});
  };
  public getSpecific = async (req:Request , res:Response )=>{
    const {id} = req.params;
    const comment = await this.commentRepository.getOne({_id:id}, {}, {populate:[{path :"replies"},
      {path:"userId" , select:"fullName firstName lastName"},
      {path:"reaction.userId" , select:"fullName firstName lastName"},
      {path:"comments.userId" , select:"fullName firstName lastName"},
      {path:"comments.reaction.userId" , select:"fullName firstName lastName"},
    ]});
    if(!comment) throw new NotFoundException("comment not found");
    return res.status(200).json({message:"comment found successfully", success:true, data:{comment}});
  };

public deleteComment = async (req:Request , res:Response )=>{
  const {id} = req.params;
  const comment = await this.commentRepository.getOne({_id:id}, {}, {populate:[{path:"postId" , select:"userId"}]});
  if(!comment) throw new NotFoundException("comment not found");

  if (comment.userId.toString()!==req.user._id.toString() && comment.postId.toString()!==req.user._id.toString() ){
      throw new UnAuthorizedException("You are not authorized to delete this post");
  }
  await this.commentRepository.delete({_id:id});
  return res.status(200).json({message:"comment deleted successfully", success:true});
};
public addReaction = async (req:Request , res:Response )=>{
  const {id} = req.params;
      const {reaction} = req.body;
  const userId = req.user._id;

  await addReactionProvider(this.commentRepository , id , userId.toString() , reaction);
return res.sendStatus(204);

};
  }
export default new CommentService();
