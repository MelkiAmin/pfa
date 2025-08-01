import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType({ isAbstract: true })
export class AbstractModel {
  @Field(() => ID)
  id: number;
}
/*// abstract.model.ts
import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class AbstractModel {
  @Field(() => ID)
  id: string;
}
*/
