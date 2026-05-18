import { body } from 'express-validator';
import { FactoryCreationAttributes } from '../../models/entity/factory';
import { StatusFactoryType } from '../../const';

export type CreationAttribute = FactoryCreationAttributes;
export type UpdateAttribute = Partial<CreationAttribute>;

export const createFactoryAttributeValidation = [
  body('name').isString().notEmpty().withMessage('Name is required'),
  body('description').optional().isString(),
  body('city').isString().notEmpty().withMessage('City is required'),
  body('address').isString().notEmpty().withMessage('Address is required'),
  body('longLat')
    .optional()
    .isArray({ min: 2, max: 2 })
    .withMessage('longLat must be an array with two numbers')
    .custom(arr => arr.every((n: any) => typeof n === 'number'))
    .withMessage('longLat values must be numbers'),
  body('establishedDate')
    .isISO8601()
    .toDate()
    .withMessage('establishedDate must be a valid date'),
  body('managerName')
    .isString()
    .notEmpty()
    .withMessage('Manager name is required'),
  body('contactEmail').isEmail().withMessage('Must be a valid email'),
  body('phoneNumber')
    .isString()
    .notEmpty()
    .withMessage('Phone number is required'),
  body('status')
    .isIn(StatusFactoryType)
    .withMessage('Invalid status value'),
];

export const updateFactoryAttributeValidation = [
  body('name')
    .optional()
    .isString()
    .notEmpty()
    .withMessage('Name must be a non-empty string'),
  body('description').optional().isString(),
  body('city')
    .optional()
    .isString()
    .notEmpty()
    .withMessage('City must be a non-empty string'),
  body('address')
    .optional()
    .isString()
    .notEmpty()
    .withMessage('Address must be a non-empty string'),
  body('longLat')
    .optional()
    .isArray({ min: 2, max: 2 })
    .withMessage('longLat must be an array of two numbers')
    .custom(arr => arr.every((n: any) => typeof n === 'number'))
    .withMessage('longLat values must be numbers'),
  body('establishedDate')
    .optional()
    .isISO8601()
    .toDate()
    .withMessage('establishedDate must be a valid ISO date'),
  body('managerName')
    .optional()
    .isString()
    .notEmpty()
    .withMessage('Manager name must be a non-empty string'),
  body('contactEmail')
    .optional()
    .isEmail()
    .withMessage('Must be a valid email'),
  body('phoneNumber')
    .optional()
    .isString()
    .notEmpty()
    .withMessage('Phone number must be a non-empty string'),
  body('status')
    .optional()
    .isIn(StatusFactoryType)
    .withMessage('Status must be one of: active, inactive, under_maintenance'),
];
