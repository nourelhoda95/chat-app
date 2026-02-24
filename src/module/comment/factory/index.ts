import { IComment, IPost, IUser } from "../../../utiliti";
import { CreateCommentDto } from "../comment.dto";
import { Comment } from "../entity";

export default class CommentFactoryService {
    createComment(createCommentDto:CreateCommentDto , user:IUser, post:IPost , 
      comment:IComment){
      const newComment = new Comment()
      
      newComment.userId = user._id;
      newComment.content = createCommentDto.content ;
      newComment.postId = post._id ||comment.postId;
      newComment.parentIds = comment._id;
        // newComment.parentIds.push(comment._id);
      newComment.reactions = [];
      newComment.mentions = [];
      
      return newComment;
    }
}
