
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('factories', [
      {
        code: 'BR001',
        name: 'Central Branch',
        description: 'Main HQ',
        city: 'New York',
        address: '123 Main St, Manhattan',
        longLat: [-73.935242, 40.73061],
        establishedDate: new Date('2010-01-01'),
        managerName: 'Alice Johnson',
        contactEmail: 'alice.johnson@example.com',
        phoneNumber: '555-1234',
        status: 'active',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        code: 'BR002',
        name: 'West Side Branch',
        description: 'Handles west coast operations',
        city: 'Los Angeles',
        address: '456 Sunset Blvd',
        longLat: [-118.2437, 34.0522],
        establishedDate: new Date('2015-06-15'),
        managerName: 'Bob Smith',
        contactEmail: 'bob.smith@example.com',
        phoneNumber: '555-5678',
        status: 'inactive',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        code: 'BR003',
        name: 'Maintenance Hub',
        city: 'Chicago',
        address: '789 Lake Shore Dr',
        longLat: [-87.6298, 41.8781],
        establishedDate: new Date('2018-11-20'),
        managerName: 'Carla White',
        contactEmail: 'carla.white@example.com',
        phoneNumber: '555-9999',
        status: 'under_maintenance',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('factories', null, {});
  },
};
