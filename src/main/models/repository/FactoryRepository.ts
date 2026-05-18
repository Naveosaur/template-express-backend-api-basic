import Factory, {
  FactoryAttributes,
  FactoryCreationAttributes,
} from '../entity/factory';

import BaseRepository from './.BaseRepository';

class FactoryRepository extends BaseRepository<
  Factory,
  FactoryAttributes,
  FactoryCreationAttributes
> { }

export default new FactoryRepository(Factory as any);
