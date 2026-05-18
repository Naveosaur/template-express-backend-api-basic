import express from 'express';
import BaseController, { paginationValidation } from '../.BaseController';
import FactoryHandler from './Handler';
import {
  createFactoryAttributeValidation,
  CreationAttribute,
  UpdateAttribute,
  updateFactoryAttributeValidation,
} from './Request';
import FactoryResponse from './Response';

const app = express.Router();

class FactoryController extends BaseController {
  private response = new FactoryResponse();
  private handler = new FactoryHandler();

  router() {
    app.get(
      '/factory',
      paginationValidation,
      async (
        req: express.Request,
        res: express.Response,
        next: express.NextFunction,
      ) => {
        try {
          const pagination = super.initPagination(req)
          const result = await this.handler.handleGetAll(pagination);
          return this.response.SendCustomResponse(
            res,
            200,
            'Success get factory',
            result,
          );
        } catch (error) {
          next(error);
        }
      },
    );

    app.post(
      '/factory/create',
      createFactoryAttributeValidation,
      async (
        req: express.Request,
        res: express.Response,
        next: express.NextFunction,
      ) => {
        try {
          super.validateRequest(req);
          const body: CreationAttribute = { ...req.body };

          const result = await this.handler.handleCreate(body);
          return this.response.CreatedNewData(
            res,
            'Codebook master has been created !',
            result,
          );
        } catch (error) {
          next(error);
        }
      },
    );

    app.put(
      '/factory/:id/update',
      updateFactoryAttributeValidation,
      async (
        req: express.Request,
        res: express.Response,
        next: express.NextFunction,
      ) => {
        try {
          super.validateRequest(req);
          const body: UpdateAttribute = { ...req.body };

          await this.handler.handleUpdate(req.params.id, body);
          return this.response.OK(res, 'Success update factory');
        } catch (error) {
          next(error);
        }
      },
    );

    app.post(
      '/factory/:id/restore',
      async (
        req: express.Request,
        res: express.Response,
        next: express.NextFunction,
      ) => {
        try {
          await this.handler.handleRestore(req.params.id);
          return this.response.OK(res, 'Success restore factory master');
        } catch (error) {
          next(error);
        }
      },
    );

    app.delete(
      '/factory/:id',
      async (
        req: express.Request,
        res: express.Response,
        next: express.NextFunction,
      ) => {
        try {
          await this.handler.handleDelete(req.params.id);
          return this.response.OK(res, 'Success delete factory master');
        } catch (error) {
          next(error);
        }
      },
    );

    app.delete(
      '/factory/:id/remove',
      async (
        req: express.Request,
        res: express.Response,
        next: express.NextFunction,
      ) => {
        try {
          await this.handler.handleDelete(req.params.id, true);
          return this.response.OK(res, 'Success remove factory master');
        } catch (error) {
          next(error);
        }
      },
    );

    return app;
  }
}

export default new FactoryController().router();
