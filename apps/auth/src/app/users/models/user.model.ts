import { AbstractModel } from '@org/graphql/abstract.model'; // chemin corrigé
import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class User extends AbstractModel {
  @Field()
  email: string;
}
