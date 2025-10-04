// Small view helpers to keep response format consistent
exports.success = (res, status = 200, data = {}) => {
  return res.status(status).json({ success: true, ...data });
};

exports.error = (res, status = 400, message = 'Something went wrong') => {
  return res.status(status).json({ success: false, message });
};
