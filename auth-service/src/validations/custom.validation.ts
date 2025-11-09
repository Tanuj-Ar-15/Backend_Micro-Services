const objectId = (value: string, helpers: any) => {
  if (!value.match(/^\d+$/)) {
    return helpers.message('"{{#label}}" must be a valid integer ID');
  }
  return value;
};

const password = (value: string, helpers: any) => {
  if (value.length < 8) {
    return helpers.message('password must be at least 8 characters');
  }
  if (!value.match(/\d/) || !value.match(/[a-zA-Z]/)) {
    return helpers.message('password must contain at least 1 letter and 1 number');
  }
  return value;
};

module.exports = {
  objectId,
  password,
};
export {};
