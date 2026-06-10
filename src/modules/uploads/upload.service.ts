export const uploadFileService = (file: Express.Multer.File) => {
  return {
    filename: file.filename,
    path: `/uploads/campaigns/${file.filename}`,
    size: file.size,
  };
};
