export const requireFields = (fields) => (req, res, next) => {
  const missing = fields.filter((f) => req.body?.[f] === undefined || req.body?.[f] === "");
  if (missing.length) {
    return res.status(400).json({ status: "fail", message: `Field wajib: ${missing.join(", ")}` });
  }
  next();
};

export const numericFields = (fields) => (req, res, next) => {
  const invalid = fields.filter((f) => isNaN(Number(req.body?.[f])));
  if (invalid.length) {
    return res.status(400).json({ status: "fail", message: `Field harus angka: ${invalid.join(", ")}` });
  }
  next();
};

export const dateField = (field) => (req, res, next) => {
  const v = new Date(req.body?.[field]);
  if (isNaN(v.getTime())) {
    return res.status(400).json({ status: "fail", message: `${field} harus format tanggal valid (YYYY-MM-DD HH:mm:ss)` });
  }
  next();
};
