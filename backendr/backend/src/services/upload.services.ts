import cloudinary from "../config/cloudinary";
import streamifier from "streamifier";

export const uploadImageService = async (
    file: Express.Multer.File,
    folder: string
) => {

    return new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder,
            },
            (error, result) => {

                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }

            }
        );

        streamifier.createReadStream(file.buffer).pipe(stream);

    });

};

export const uploadPdfService = async (
    file: Express.Multer.File
) => {

    return new Promise<any>((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "curevista/reports",

                resource_type: "raw",
            },

            (error, result) => {

                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }

            }
        );

        stream.end(file.buffer);
    });
};