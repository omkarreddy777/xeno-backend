export const tenantContext = (req, res, next) => {
  if (req.user && req.user.tenantId) {
    req.tenantId = req.user.tenantId;
    return next();
  }

  const fromHeader = req.headers["x-tenant-id"];
  if (fromHeader) {
    req.tenantId = Number(fromHeader);
    return next();
  }

  return res.status(400).json({ message: "Tenant context missing" });
};
