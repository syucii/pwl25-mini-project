export const ok = (res, data, message = "OK") =>
  res.status(200).json({ status: "success", message, data });

export const created = (res, data, message = "Created") =>
  res.status(201).json({ status: "success", message, data });

export const notFoundError = (msg = "Not Found") => {
  const err = new Error(msg);
  err.status = 404;
  return err;
};
