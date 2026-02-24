import { Model , QueryOptions , ProjectionType , RootFilterQuery, UpdateQuery } from "mongoose";
import { MongooseUpdateQueryOptions } from "mongoose";
import { Document } from "mongoose";
export abstract class AbstractRepository<T> {
  constructor(protected model: Model<T>){

  }
async create(item:Partial <T>): Promise< T & Document>{
    //doc=createdItem
    const createdItem = new this.model(item);
    createdItem["isNew"]=true;
    return (await createdItem.save()) as unknown as T &  Document;
    
  }

  async exist(filter:RootFilterQuery<T>,
    projection?: ProjectionType<T>,
    options?: QueryOptions<T>,
  ){
    return await this.model.findOne(filter , projection, options);
  }





  async getOne(filter:RootFilterQuery<T>,
    projection?: ProjectionType<T>,
    options?: QueryOptions<T>,
  ){
    return await this.model.findOne(filter , projection, options);
  }

  async update(
    filter: RootFilterQuery<T>,
    update: UpdateQuery<T>,
    options?: MongooseUpdateQueryOptions
  ){
     await this.model.updateOne(filter, update, options);
  }

async  delete(filter:RootFilterQuery<T>){
    await this.model.deleteOne(filter);
}


}
