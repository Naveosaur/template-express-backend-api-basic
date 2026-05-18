import { CreationAttribute, UpdateAttribute } from './Request';
import FactoryRepository from '../../models/repository/FactoryRepository';
import { PaginationType } from '../.BaseController';

class FactoryHandler {
  private repository = FactoryRepository;

  async handleGetAll(pagination: PaginationType): Promise<any> {
    return await this.repository.getPaginationData(pagination, {
      where: {},
    });
  }

  async handleCreate(body: CreationAttribute): Promise<any> {
    return await this.repository.insertNewData(body);
  }

  async handleUpdate(id: string, body: UpdateAttribute): Promise<any> {
    return await this.repository.updateData(body, {
      where: { id },
    });
  }
  async handleRestore(id: string): Promise<any> {
    return await this.repository.restoreData({
      where: { id },
    });
  }

  async handleDelete(id: string, force: boolean = false): Promise<any> {
    return await this.repository.deleteData({
      where: { id },
      force,
    });
  }
}
export default FactoryHandler;
