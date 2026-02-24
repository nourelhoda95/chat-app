import { id } from "zod/v4/locales";

import { NotFoundException } from "../../error";
import { PostRepository ,commentRepository} from "../../../DB";
import { REACTION } from "../enum";

export const addReactionProvider= async(
  repo:commentRepository | PostRepository ,
   id:string , userId:string , reaction:string)=>{

    const postExist=  await repo.exist({_id:id});
    if(!postExist){ throw new NotFoundException("Post not found");}
    const userReactedIndex = postExist.reactions.findIndex((reaction)=>
    {
      return reaction.userId.toString()===userId
    });
  
    if(userReactedIndex!==-1){  
      // postExist.reactions.splice(userReactedIndex,1);
      // await repo.update({_id:id},
      //   {$set:{reactions:postExist.reactions}});
      // return res.sendStatus(204);
    
    await repo.update({_id:id},
      {$push:{reactions:{userId,
        reaction :{reaction:[null, undefined,""]
          .includes(reaction)?REACTION.like:reaction}}}});


            }else if([undefined,null,""].includes(reaction)){
              await repo.update({_id:id},
                {$pull:{reactions:{userId}}});
              
            }else {
              await  repo.update({_id:id , "reactions.$.userId":userId},
                  {"reaction.$.reaction":reaction,
                  
                  });
              }
         
             };
