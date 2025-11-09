import Joi from 'joi';

export const createToken = {
  body: Joi.object().keys({
    ChainId: Joi.number().required(),
    address: Joi.string()
      .required()
      .pattern(/^0x[a-fA-F0-9]{40}$/)
      .message('Invalid Ethereum address format'),
    symbol: Joi.string().required(),
    decimals: Joi.number().integer().min(0).required(),
    token: Joi.string().required(),
    type: Joi.string().valid('access', 'refresh', 'resetPassword', 'verifyEmail').required(),
    expires: Joi.date().iso().required().messages({
      'date.format': 'Expires must be a valid ISO date string',
    }),
  }),
};
