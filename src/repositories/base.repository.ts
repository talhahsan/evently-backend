import { DeleteNotSupportedError } from "../errors/app.error.js";

/**
 * Minimal shared Prisma repository wrapper for plain CRUD delegates.
 * It is intentionally small and does not try to abstract transactions,
 * relation-heavy includes, or model-specific query workflows.
 */
export abstract class BaseRepository<
  TCreateArgs,
  TCreateResult,
  TUpdateArgs,
  TUpdateResult,
  TFindUniqueArgs,
  TFindUniqueResult,
  TFindManyArgs,
  TFindManyResult,
  TDeleteArgs
> {
  constructor(
    protected readonly delegate: {
      create(args: TCreateArgs): Promise<TCreateResult>;
      update(args: TUpdateArgs): Promise<TUpdateResult>;
      findUnique(args: TFindUniqueArgs): Promise<TFindUniqueResult>;
      findMany(args?: TFindManyArgs): Promise<TFindManyResult>;
      delete?(args: TDeleteArgs): Promise<unknown>;
    }
  ) {}

  /**
   * Creates a record through the bound Prisma delegate.
   * @param args Prisma create arguments for the target model.
   * @returns The created record.
   */
  protected create(args: TCreateArgs) {
    return this.delegate.create(args);
  }

  /**
   * Updates a record through the bound Prisma delegate.
   * @param args Prisma update arguments for the target model.
   * @returns The updated record.
   */
  protected update(args: TUpdateArgs) {
    return this.delegate.update(args);
  }

  /**
   * Finds a single record by a unique query.
   * @param args Prisma unique lookup arguments for the target model.
   * @returns The matching record or null.
   */
  protected findById(args: TFindUniqueArgs) {
    return this.delegate.findUnique(args);
  }

  /**
   * Finds multiple records through the bound Prisma delegate.
   * @param args Optional Prisma list query arguments.
   * @returns The matching record list.
   */
  protected findMany(args?: TFindManyArgs) {
    return this.delegate.findMany(args);
  }

  /**
   * Deletes a record through the bound Prisma delegate when supported.
   * @param args Prisma delete arguments for the target model.
   * @returns The deleted record.
   */
  protected delete(args: TDeleteArgs) {
    if (!this.delegate.delete) {
      throw new DeleteNotSupportedError();
    }

    return this.delegate.delete(args);
  }
}
